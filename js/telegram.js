/* Gửi báo cáo kết quả làm bài về Telegram qua cầu nối Worker (giấu kín token) hoặc trực tiếp, kèm hàng đợi tự thử lại. */
(function () {
  const QUEUE_KEY = 'hoa11-tg-queue-v1';
  const MAX_QUEUE = 30;

  function cfg() {
    return window.HOA11_CONFIG || {};
  }

  function hasEndpoint() {
    return Boolean(String(cfg().REPORT_ENDPOINT || '').trim());
  }

  function hasDirect() {
    const c = cfg();
    return Boolean(String(c.TELEGRAM_BOT_TOKEN || '').trim() && String(c.TELEGRAM_CHAT_ID || '').trim());
  }

  function isConfigured() {
    return hasEndpoint() || hasDirect();
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;');
  }

  function readQueue() {
    try {
      const raw = localStorage.getItem(QUEUE_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (error) {
      return [];
    }
  }

  function writeQueue(list) {
    try {
      localStorage.setItem(QUEUE_KEY, JSON.stringify(list.slice(-MAX_QUEUE)));
    } catch (error) {
      /* Bỏ qua nếu bộ nhớ đầy. */
    }
  }

  async function sendEndpoint(body) {
    if (!hasEndpoint()) return false;
    const url = String(cfg().REPORT_ENDPOINT).trim();
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify(body)
      });
      return res.ok;
    } catch (error) {
      return false;
    }
  }

  async function sendRaw(text) {
    if (!hasDirect()) return false;
    const c = cfg();
    const token = String(c.TELEGRAM_BOT_TOKEN).trim();
    const chatId = String(c.TELEGRAM_CHAT_ID).trim();
    const url = `https://api.telegram.org/bot${encodeURIComponent(token)}/sendMessage`;
    try {
      const res = await fetch(url, {
        method: 'POST',
        body: new URLSearchParams({
          chat_id: chatId,
          text,
          parse_mode: 'HTML',
          disable_web_page_preview: 'true'
        })
      });
      return res.ok;
    } catch (error) {
      return false;
    }
  }

  async function flushQueue() {
    if (!isConfigured()) return 0;
    const queue = readQueue();
    if (!queue.length) return 0;
    let sent = 0;
    const remaining = [];
    for (let i = 0; i < queue.length; i += 1) {
      const item = queue[i];
      let ok = false;
      if (item.mode === 'endpoint') {
        if (!hasEndpoint()) {
          remaining.push(item);
          continue;
        }
        ok = await sendEndpoint(item.body);
      } else {
        if (!hasDirect()) {
          remaining.push(item);
          continue;
        }
        ok = await sendRaw(item.text);
      }
      if (ok) {
        sent += 1;
      } else {
        remaining.push(...queue.slice(i));
        break;
      }
    }
    writeQueue(remaining);
    return sent;
  }

  function formatTimeStamp(date = new Date()) {
    const d = String(date.getDate()).padStart(2, '0');
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const y = date.getFullYear();
    const hh = String(date.getHours()).padStart(2, '0');
    const mm = String(date.getMinutes()).padStart(2, '0');
    return `${d}/${m}/${y} ${hh}:${mm}`;
  }

  function buildAttemptBody(payload) {
    const { profile, exam, result, elapsedSeconds, tabSwitches, attemptNo, levelInfo } = payload;
    const totalQuestions = (exam.multipleChoice?.length || 0) + (exam.trueFalse?.length || 0) + (exam.shortAnswer?.length || 0);
    return {
      type: 'attempt',
      name: String(profile.name || 'Ẩn danh').slice(0, 40),
      className: String(profile.className || '11A10').slice(0, 12),
      examTitle: String(exam.title || '').slice(0, 80),
      examCode: String(exam.code || '').slice(0, 24),
      challengeCode: exam.challengeCode ? String(exam.challengeCode).slice(0, 24) : '',
      attemptNo: attemptNo ? Number(attemptNo) : null,
      score: Number(result.total || 0),
      correctCount: Number(result.correctCount || 0),
      totalQuestions,
      elapsedSeconds: Math.max(0, Math.round(elapsedSeconds || 0)),
      tabSwitches: Math.max(0, Number(tabSwitches || 0)),
      weakLessons: (result.weakLessons || []).map(w => ({ lesson: Number(w.lesson), count: Number(w.count) })),
      level: Number(levelInfo?.level || 1),
      xp: Number(profile.xp || 0),
      streak: Number(profile.streak || 0),
      sentAt: formatTimeStamp()
    };
  }

  function formatAttemptMessage(payload) {
    const { profile, exam, result, elapsedSeconds, tabSwitches, attemptNo, levelInfo } = payload;
    const totalQuestions = (exam.multipleChoice?.length || 0) + (exam.trueFalse?.length || 0) + (exam.shortAnswer?.length || 0);
    const s = Math.max(0, Math.round(elapsedSeconds || 0));
    const mins = String(Math.floor(s / 60)).padStart(2, '0');
    const secs = String(s % 60).padStart(2, '0');
    const scoreStr = Number(result.total || 0).toFixed(2).replace('.', ',');
    const roomLine = exam.challengeCode
      ? ` · 🏁 Phòng: <b>${escapeHtml(exam.challengeCode)}</b> · lượt #${attemptNo || 1}`
      : '';
    const weakText = (result.weakLessons || []).length
      ? result.weakLessons.map(w => `Bài ${w.lesson} (${w.count})`).join(', ')
      : 'Không có';
    const classLabel = profile.className ? escapeHtml(profile.className) : '11A10';

    return [
      '🧪 <b>TRẠM HÓA 11A10 — KẾT QUẢ MỚI</b>',
      `👤 <b>${escapeHtml(profile.name || 'Ẩn danh')}</b> · Lớp ${classLabel}`,
      `📝 ${escapeHtml(exam.title)} (Mã ${escapeHtml(exam.code)})${roomLine}`,
      `🏆 <b>${scoreStr}/10</b> · Đúng ${result.correctCount}/${totalQuestions}`,
      `⏱ ${mins}p ${secs}s · 🔀 Rời tab: ${tabSwitches || 0} lần`,
      `📉 Cần ôn: ${escapeHtml(weakText)}`,
      `⭐ Cấp ${levelInfo.level} · ${profile.xp || 0} XP · 🔥 chuỗi ${profile.streak || 0} ngày`,
      `🕒 ${formatTimeStamp()}`
    ].join('\n');
  }

  async function sendAttempt(payload) {
    if (!isConfigured()) return { status: 'disabled' };
    const c = cfg();
    const kind = payload.exam.kind || (String(payload.exam.id || '').startsWith('exam-') ? 'fixed' : 'other');
    const allowedWhenFiltered = ['challenge', 'daily', 'fixed', 'semester', 'practice'];
    if (c.SEND_ALL_ATTEMPTS === false && !allowedWhenFiltered.includes(kind)) {
      return { status: 'skipped' };
    }

    if (hasEndpoint()) {
      const body = buildAttemptBody(payload);
      const ok = await sendEndpoint(body);
      if (ok) {
        flushQueue();
        return { status: 'sent' };
      }
      const queue = readQueue();
      queue.push({ mode: 'endpoint', body, ts: Date.now() });
      writeQueue(queue);
      return { status: 'queued' };
    }

    const text = formatAttemptMessage(payload);
    const ok = await sendRaw(text);
    if (ok) {
      flushQueue();
      return { status: 'sent' };
    }
    const queue = readQueue();
    queue.push({ mode: 'direct', text, ts: Date.now() });
    writeQueue(queue);
    return { status: 'queued' };
  }

  async function sendTest() {
    if (!isConfigured()) return false;
    if (hasEndpoint()) {
      return sendEndpoint({ type: 'test' });
    }
    return sendRaw('✅ Trạm Hóa 11A10 đã kết nối Telegram thành công!');
  }

  window.TeacherReport = { isConfigured, sendAttempt, flushQueue, sendTest };
})();
