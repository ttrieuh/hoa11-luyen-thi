/* Chế độ Luyện nhanh 10 câu & Thử thách hằng ngày có phản hồi tức thì từng câu. */
(function () {
  const letters = ['A', 'B', 'C', 'D'];
  let state = {
    exam: null,
    index: 0,
    answers: {},
    combo: 0,
    answeredCurrent: false,
    startedAt: 0,
    timerHandle: null,
    onFinish: null
  };

  function escapeHtml(value) {
    return String(value ?? '')
      .normalize('NFC')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  function stop() {
    clearInterval(state.timerHandle);
    state.timerHandle = null;
  }

  function formatTimer(ms) {
    const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
    const m = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
    const s = String(totalSeconds % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function finish() {
    stop();
    const cb = state.onFinish;
    const answers = state.answers;
    const elapsedSeconds = Math.max(1, Math.round((Date.now() - state.startedAt) / 1000));
    state.onFinish = null;
    if (typeof cb === 'function') cb(answers, elapsedSeconds);
  }

  function updateClock() {
    const el = document.querySelector('#quiz-timer');
    if (!el || !state.exam) return;
    const duration = (state.exam.durationMinutes || 10) * 60 * 1000;
    const remaining = duration - (Date.now() - state.startedAt);
    el.textContent = formatTimer(remaining);
    el.classList.toggle('is-low', remaining <= 120000);
    if (remaining <= 0) {
      finish();
    }
  }

  function render() {
    const container = document.querySelector('#quiz-view');
    if (!container || !state.exam) return;
    const questions = state.exam.multipleChoice || [];
    const q = questions[state.index];
    if (!q) {
      finish();
      return;
    }
    const total = questions.length;
    const pct = Math.round(((state.index + (state.answeredCurrent ? 1 : 0)) / total) * 100);
    const chosen = state.answers[q.id];
    const isAnswered = state.answeredCurrent;

    const optionsHtml = q.options.map((opt, idx) => {
      let cls = 'quiz-option';
      if (isAnswered) {
        if (idx === q.answer) cls += ' is-right';
        else if (idx === chosen) cls += ' is-wrong';
      }
      return `<button type="button" class="${cls}" data-quiz-choice="${idx}"${isAnswered ? ' disabled' : ''}><span class="option__letter">${letters[idx]}</span><span>${escapeHtml(opt)}</span></button>`;
    }).join('');

    const imageHtml = q.image
      ? `<figure class="question-image"><img src="${escapeHtml(q.image)}" alt="Hình minh họa cho câu hỏi"></figure>`
      : '';

    const feedbackHtml = isAnswered
      ? `<div class="quiz-feedback ${chosen === q.answer ? 'is-ok' : 'is-bad'}">
          <strong>${chosen === q.answer ? 'Chính xác!' : `Chưa đúng — Đáp án là ${letters[q.answer]}.`}</strong>
          <p>${escapeHtml(q.explanation || '')}</p>
          <div class="quiz-feedback__actions">
            ${q.lesson ? `<button type="button" class="jump-lesson-btn" data-jump-lesson="${q.lesson}">Ôn Bài ${q.lesson} →</button>` : ''}
            <button type="button" class="button button--primary" data-quiz-next>${state.index === total - 1 ? 'Xem kết quả →' : 'Câu tiếp →'}</button>
          </div>
        </div>`
      : '';

    container.innerHTML = `
      <div class="quiz-shell">
        <header class="quiz-header">
          <div>
            <p class="eyebrow">${escapeHtml(state.exam.title)}</p>
            <div class="quiz-meta">
              <strong>Câu ${state.index + 1}/${total}</strong>
              <span class="quiz-combo">🔥 Chuỗi đúng: ${state.combo}</span>
            </div>
          </div>
          <div class="quiz-header__right">
            <span class="timer" id="quiz-timer">10:00</span>
            <button type="button" class="button button--quiet" data-action="home">Thoát</button>
          </div>
        </header>
        <div class="progress-track" aria-hidden="true"><span style="width: ${pct}%"></span></div>
        <article class="quiz-card">
          <p class="quiz-lesson-tag">${q.lesson ? `Bài ${q.lesson} · ` : ''}${escapeHtml(q.topic || 'Trắc nghiệm')}</p>
          <h2>${escapeHtml(q.text)}</h2>
          ${imageHtml}
          <div class="quiz-options">${optionsHtml}</div>
          ${feedbackHtml}
        </article>
      </div>`;
    updateClock();
  }

  function handleClick(event) {
    const choiceBtn = event.target.closest('[data-quiz-choice]');
    if (choiceBtn && state.exam && !state.answeredCurrent) {
      const idx = Number(choiceBtn.dataset.quizChoice);
      const q = state.exam.multipleChoice[state.index];
      state.answers[q.id] = idx;
      state.answeredCurrent = true;
      state.combo = idx === q.answer ? state.combo + 1 : 0;
      render();
      return;
    }

    if (event.target.closest('[data-quiz-next]') && state.exam) {
      if (state.index < state.exam.multipleChoice.length - 1) {
        state.index += 1;
        state.answeredCurrent = false;
        render();
      } else {
        finish();
      }
    }
  }

  let wired = false;
  function start(exam, onFinish) {
    stop();
    const view = document.querySelector('#quiz-view');
    if (view && !wired) {
      view.addEventListener('click', handleClick);
      wired = true;
    }
    state = {
      exam,
      index: 0,
      answers: {},
      combo: 0,
      answeredCurrent: false,
      startedAt: Date.now(),
      timerHandle: null,
      onFinish
    };
    render();
    state.timerHandle = setInterval(updateClock, 1000);
  }

  window.QuickQuiz = { start, stop };
})();
