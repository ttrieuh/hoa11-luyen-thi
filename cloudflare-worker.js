/* Cloudflare Worker làm cầu nối bảo mật gửi báo cáo Trạm Hóa 11 về Telegram.
 * Đặt 2 biến Secret trên Cloudflare: TELEGRAM_BOT_TOKEN và TELEGRAM_CHAT_ID.
 * Tuỳ chọn đặt biến ALLOWED_ORIGIN (mặc định: https://ttrieuh.github.io).
 */

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function corsHeaders(allowedOrigin) {
  return {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json; charset=utf-8'
  };
}

function jsonResponse(payload, status, allowedOrigin) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: corsHeaders(allowedOrigin)
  });
}

function formatAttemptText(data) {
  const name = String(data.name || '').trim().slice(0, 40);
  const score = Number(data.score);
  const totalQuestions = Number(data.totalQuestions);
  const correctCount = Number(data.correctCount);
  if (name.length < 2 || Number.isNaN(score) || score < 0 || score > 10 || !Number.isFinite(totalQuestions) || totalQuestions < 1 || Number.isNaN(correctCount) || correctCount < 0 || correctCount > totalQuestions) {
    return null;
  }

  const classLabel = String(data.className || '').trim().slice(0, 12) || '11A10';
  const examTitle = String(data.examTitle || 'Bài luyện tập').slice(0, 80);
  const examCode = String(data.examCode || '').slice(0, 24);
  const challengeCode = String(data.challengeCode || '').trim().slice(0, 24);
  const attemptNo = Math.max(1, Math.round(Number(data.attemptNo) || 1));
  const elapsed = Math.max(0, Math.round(Number(data.elapsedSeconds) || 0));
  const mins = String(Math.floor(elapsed / 60)).padStart(2, '0');
  const secs = String(elapsed % 60).padStart(2, '0');
  const tabSwitches = Math.max(0, Math.round(Number(data.tabSwitches) || 0));
  const level = Math.max(1, Math.round(Number(data.level) || 1));
  const xp = Math.max(0, Math.round(Number(data.xp) || 0));
  const streak = Math.max(0, Math.round(Number(data.streak) || 0));
  const sentAt = String(data.sentAt || '').slice(0, 24);

  const weakList = Array.isArray(data.weakLessons) ? data.weakLessons.slice(0, 6) : [];
  const weakText = weakList.length
    ? weakList.map(w => `Bài ${Number(w.lesson) || '?'} (${Number(w.count) || 0})`).join(', ')
    : 'Không có';

  const scoreStr = score.toFixed(2).replace('.', ',');
  const roomLine = challengeCode
    ? ` · 🏁 Phòng: <b>${escapeHtml(challengeCode)}</b> · lượt #${attemptNo}`
    : '';

  return [
    '🧪 <b>TRẠM HÓA 11A10 — KẾT QUẢ MỚI</b>',
    `👤 <b>${escapeHtml(name)}</b> · Lớp ${escapeHtml(classLabel)}`,
    `📝 ${escapeHtml(examTitle)} (Mã ${escapeHtml(examCode)})${roomLine}`,
    `🏆 <b>${scoreStr}/10</b> · Đúng ${Math.round(correctCount)}/${Math.round(totalQuestions)}`,
    `⏱ ${mins}p ${secs}s · 🔀 Rời tab: ${tabSwitches} lần`,
    `📉 Cần ôn: ${escapeHtml(weakText)}`,
    `⭐ Cấp ${level} · ${xp} XP · 🔥 chuỗi ${streak} ngày`,
    sentAt ? `🕒 ${escapeHtml(sentAt)}` : ''
  ].filter(Boolean).join('\n');
}

export default {
  async fetch(request, env) {
    const allowedOrigin = String(env.ALLOWED_ORIGIN || 'https://ttrieuh.github.io').replace(/\/+$/, '');
    const origin = String(request.headers.get('Origin') || '').replace(/\/+$/, '');

    if (request.method === 'OPTIONS') {
      if (origin && origin !== allowedOrigin) {
        return jsonResponse({ ok: false, error: 'Forbidden origin' }, 403, allowedOrigin);
      }
      return new Response(null, { status: 204, headers: corsHeaders(allowedOrigin) });
    }

    if (request.method !== 'POST') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405, allowedOrigin);
    }

    if (origin !== allowedOrigin) {
      return jsonResponse({ ok: false, error: 'Forbidden origin' }, 403, allowedOrigin);
    }

    const token = String(env.TELEGRAM_BOT_TOKEN || '').trim();
    const chatId = String(env.TELEGRAM_CHAT_ID || '').trim();
    if (!token || !chatId) {
      return jsonResponse({ ok: false, error: 'Missing worker secrets' }, 500, allowedOrigin);
    }

    let data;
    try {
      const raw = await request.text();
      data = JSON.parse(raw);
    } catch (error) {
      return jsonResponse({ ok: false, error: 'Invalid JSON' }, 400, allowedOrigin);
    }

    let text = '';
    if (data && data.type === 'test') {
      text = '✅ Trạm Hóa 11A10 đã kết nối Telegram thành công qua Cloudflare Worker!';
    } else if (data && data.type === 'attempt') {
      text = formatAttemptText(data);
      if (!text) {
        return jsonResponse({ ok: false, error: 'Invalid attempt payload' }, 400, allowedOrigin);
      }
    } else {
      return jsonResponse({ ok: false, error: 'Unknown payload type' }, 400, allowedOrigin);
    }

    const tgRes = await fetch(`https://api.telegram.org/bot${encodeURIComponent(token)}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
        disable_web_page_preview: true
      })
    });

    if (!tgRes.ok) {
      return jsonResponse({ ok: false, error: 'Telegram API error' }, 502, allowedOrigin);
    }
    return jsonResponse({ ok: true }, 200, allowedOrigin);
  }
};
