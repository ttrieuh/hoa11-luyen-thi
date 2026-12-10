/* Gửi báo cáo kết quả làm bài về Telegram của giáo viên kèm hàng đợi tự thử lại. */
(function () {
  const QUEUE_KEY = 'hoa11-tg-queue-v1';
  const MAX_QUEUE = 30;

  function cfg() {
    return window.HOA11_CONFIG || {};
  }

  function isConfigured() {
    const c = cfg();
    return Boolean(String(c.TELEGRAM_BOT_TOKEN || '').trim() && String(c.TELEGRAM_CHAT_ID || '').trim());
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

  async function sendRaw(text) {
    if (!isConfigured()) return false;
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
      const ok = await sendRaw(queue[i].text);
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
    const classLabel = profile.className ? escapeHtml(profile.className) : '—';

    return [
      '🧪 <b>TRẠM HÓA 11 — KẾT QUẢ MỚI</b>',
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
    const text = formatAttemptMessage(payload);
    const ok = await sendRaw(text);
    if (ok) {
      flushQueue();
      return { status: 'sent' };
    }
    const queue = readQueue();
    queue.push({ text, ts: Date.now() });
    writeQueue(queue);
    return { status: 'queued' };
  }

  async function sendTest() {
    if (!isConfigured()) return false;
    return sendRaw('✅ Trạm Hóa 11 đã kết nối Telegram thành công!');
  }

  window.TeacherReport = { isConfigured, sendAttempt, flushQueue, sendTest };
})();
