/* Dựng giao diện đề, nhận đáp án, sổ lỗi, lịch sử, flashcard và báo cáo sau chấm. */
(function () {
  const letters = ['A', 'B', 'C', 'D'];
  let toastTimer = null;
  let flashcardState = { lessonNumber: 7, cards: [], index: 0, flipped: false };

  function normalizeText(value) {
    return String(value ?? '').normalize('NFC');
  }

  function escapeHtml(value) {
    return normalizeText(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  function showToast(message) {
    const toast = document.querySelector('#toast');
    if (!toast) return;
    toast.textContent = normalizeText(message);
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2800);
  }

  function questionImage(question) {
    if (!question.image) return '';
    return `<figure class="question-image"><img src="${escapeHtml(question.image)}" alt="Hình minh họa cho câu hỏi" loading="lazy"></figure>`;
  }

  function flagButton(questionId, flags = {}) {
    const isFlagged = Boolean(flags[questionId]);
    return `<button type="button" class="flag-btn${isFlagged ? ' is-flagged' : ''}" data-flag-id="${escapeHtml(questionId)}" aria-pressed="${isFlagged ? 'true' : 'false'}">${isFlagged ? '★ Đã đánh dấu' : '☆ Đánh dấu'}</button>`;
  }

  function renderMultipleChoice(question, index, saved, flags = {}) {
    const options = question.options.map((option, optionIndex) => {
      const checked = Number(saved) === optionIndex ? ' checked' : '';
      return `<label class="option"><input type="radio" name="${question.id}" value="${optionIndex}"${checked}><span class="option__letter">${letters[optionIndex]}</span><span>${escapeHtml(option)}</span></label>`;
    }).join('');
    const lessonLabel = question.lesson ? ` · Bài ${question.lesson}` : '';
    return `<fieldset class="question" id="${question.id}" data-question-id="${question.id}" data-kind="mcq"${question.lesson ? ` data-lesson="${question.lesson}"` : ''}><legend><div class="question-head"><span>Câu ${index + 1}${lessonLabel}</span>${flagButton(question.id, flags)}</div>${escapeHtml(question.text)}</legend>${questionImage(question)}<div class="options">${options}</div></fieldset>`;
  }

  function renderTrueFalse(question, index, saved = {}, flags = {}) {
    const statements = question.statements.map((statement, statementIndex) => {
      const value = saved[statementIndex];
      return `<div class="tf-row"><p><strong>${String.fromCharCode(97 + statementIndex)})</strong> ${escapeHtml(statement)}</p><div class="tf-control" role="group" aria-label="Ý ${String.fromCharCode(97 + statementIndex)}"><label><input type="radio" name="${question.id}-${statementIndex}" value="true"${value === true ? ' checked' : ''}><span>Đúng</span></label><label><input type="radio" name="${question.id}-${statementIndex}" value="false"${value === false ? ' checked' : ''}><span>Sai</span></label></div></div>`;
    }).join('');
    const lessonLabel = question.lesson ? ` · Bài ${question.lesson}` : '';
    return `<fieldset class="question question--tf" id="${question.id}" data-question-id="${question.id}" data-kind="tf"${question.lesson ? ` data-lesson="${question.lesson}"` : ''}><legend><div class="question-head"><span>Câu ${index + 1}${lessonLabel}</span>${flagButton(question.id, flags)}</div>${escapeHtml(question.text)}</legend>${questionImage(question)}<div class="tf-list">${statements}</div></fieldset>`;
  }

  function renderShort(question, index, saved, flags = {}) {
    const lessonLabel = question.lesson ? ` · Bài ${question.lesson}` : '';
    return `<fieldset class="question question--short" id="${question.id}" data-question-id="${question.id}" data-kind="short"${question.lesson ? ` data-lesson="${question.lesson}"` : ''}><legend><div class="question-head"><span>Câu ${index + 1}${lessonLabel}</span>${flagButton(question.id, flags)}</div>${escapeHtml(question.text)}</legend>${questionImage(question)}<label class="short-input"><span>Đáp án</span><input type="text" name="${question.id}" value="${escapeHtml(saved || '')}" autocomplete="off" inputmode="decimal" placeholder="Nhập kết quả"></label></fieldset>`;
  }

  function sectionHeader(part, title, points, note) {
    return `<header class="section-heading"><div><p>${part}</p><h2>${title}</h2></div><strong>${points}</strong><span>${note}</span></header>`;
  }

  function totalQuestionCount(exam) {
    return (exam.multipleChoice?.length || 0) + (exam.trueFalse?.length || 0) + (exam.shortAnswer?.length || 0);
  }

  function renderExam(exam, answers = {}, flags = {}) {
    document.querySelector('#exam-code').textContent = `Mã đề ${exam.code}`;
    document.querySelector('#exam-title').textContent = normalizeText(exam.title);
    document.querySelector('#exam-subtitle').textContent = normalizeText(exam.subtitle);
    document.querySelector('#exam-atoms').textContent = normalizeText(`Cho biết nguyên tử khối: ${exam.atoms}`);
    document.querySelector('#active-exam-label').textContent = normalizeText(`${exam.title} · Mã ${exam.code}`);
    document.querySelector('#exam-duration').textContent = `${exam.durationMinutes} phút`;
    document.querySelector('#exam-question-count').textContent = `${totalQuestionCount(exam)} câu`;

    const mcqs = exam.multipleChoice || [];
    const tfs = exam.trueFalse || [];
    const shorts = exam.shortAnswer || [];
    const isLessonOnly = exam.scoringMode === 'lesson';
    const isScaled = exam.scoringMode === 'mixed' || exam.scoringMode === 'adaptive';

    let html = '';
    if (isLessonOnly) {
      html = `<section class="paper-section">${sectionHeader('BÀI ĐÃ CHỌN', 'Trắc nghiệm theo phạm vi', '10 điểm', `${mcqs.length} câu · Điểm quy đổi về thang 10`)}${mcqs.map((question, index) => renderMultipleChoice(question, index, answers[question.id], flags)).join('')}</section>`;
    } else {
      const parts = [];
      if (mcqs.length) {
        parts.push(`<section class="paper-section">${sectionHeader('PHẦN I', 'Trắc nghiệm nhiều phương án', isScaled ? `${mcqs.length} câu` : '4,5 điểm', isScaled ? `${mcqs.length} câu · Tính vào tổng thang 10` : `${mcqs.length} câu · Mỗi câu đúng 0,25 điểm`)}${mcqs.map((question, index) => renderMultipleChoice(question, index, answers[question.id], flags)).join('')}</section>`);
      }
      if (tfs.length) {
        parts.push(`<section class="paper-section">${sectionHeader('PHẦN II', 'Trắc nghiệm đúng – sai', isScaled ? `${tfs.length} câu` : '4,0 điểm', `${tfs.length} câu · Chấm theo số ý đúng trong từng câu`)}${tfs.map((question, index) => renderTrueFalse(question, index, answers[question.id], flags)).join('')}</section>`);
      }
      if (shorts.length) {
        parts.push(`<section class="paper-section">${sectionHeader('PHẦN III', 'Trả lời ngắn', isScaled ? `${shorts.length} câu` : '1,5 điểm', isScaled ? `${shorts.length} câu · Tính vào tổng thang 10` : `${shorts.length} câu · Mỗi câu đúng 0,25 điểm`)}${shorts.map((question, index) => renderShort(question, index, answers[question.id], flags)).join('')}</section>`);
      }
      html = parts.join('');
    }
    document.querySelector('#question-sections').innerHTML = html;
    renderNavigation(exam);
  }

  function renderNavigation(exam) {
    const groups = exam.scoringMode === 'lesson'
      ? [['Kiểm tra', exam.multipleChoice || []]]
      : [['I', exam.multipleChoice || []], ['II', exam.trueFalse || []], ['III', exam.shortAnswer || []]];
    document.querySelector('#question-nav').innerHTML = groups
      .filter(([, questions]) => questions.length)
      .map(([label, questions]) => `<div class="nav-group"><span>${label === 'Kiểm tra' ? label : `Phần ${label}`}</span><div>${questions.map((question, index) => `<a href="#${question.id}" data-nav-id="${question.id}" aria-label="${label === 'Kiểm tra' ? 'Câu' : `Phần ${label}, câu`} ${index + 1}">${index + 1}</a>`).join('')}</div></div>`)
      .join('');
  }

  function collectAnswers(exam, form) {
    const answers = {};
    (exam.multipleChoice || []).forEach(question => {
      const checked = form.querySelector(`input[name="${question.id}"]:checked`);
      if (checked) answers[question.id] = Number(checked.value);
    });
    (exam.trueFalse || []).forEach(question => {
      const values = {};
      question.statements.forEach((_, index) => {
        const checked = form.querySelector(`input[name="${question.id}-${index}"]:checked`);
        if (checked) values[index] = checked.value === 'true';
      });
      if (Object.keys(values).length) answers[question.id] = values;
    });
    (exam.shortAnswer || []).forEach(question => {
      const value = form.querySelector(`input[name="${question.id}"]`)?.value.trim();
      if (value) answers[question.id] = value;
    });
    return answers;
  }

  function completedCount(exam, answers) {
    let count = 0;
    (exam.multipleChoice || []).forEach(question => { if (answers[question.id] !== undefined) count += 1; });
    (exam.trueFalse || []).forEach(question => { if (Object.keys(answers[question.id] || {}).length === 4) count += 1; });
    (exam.shortAnswer || []).forEach(question => { if (String(answers[question.id] || '').trim()) count += 1; });
    return count;
  }

  function updateProgress(exam, answers, flags = {}, navFilter = 'all') {
    const completed = completedCount(exam, answers);
    const total = totalQuestionCount(exam);
    const flaggedCount = Object.values(flags).filter(Boolean).length;
    document.querySelector('#progress-count').textContent = `${completed}/${total}`;
    document.querySelector('#flagged-count').textContent = String(flaggedCount);
    document.querySelector('#progress-bar').style.width = `${total ? (completed / total * 100) : 0}%`;
    document.querySelector('#submit-note').textContent = completed === total ? `Bạn đã trả lời đủ ${total} câu.` : `Còn ${total - completed} câu chưa hoàn tất.`;

    const allQuestions = [...(exam.multipleChoice || []), ...(exam.trueFalse || []), ...(exam.shortAnswer || [])];
    let visibleTotal = 0;
    document.querySelectorAll('[data-nav-id]').forEach(link => {
      const question = allQuestions.find(item => item.id === link.dataset.navId);
      if (!question) return;
      let done = answers[question.id] !== undefined;
      if ((exam.trueFalse || []).includes(question)) done = Object.keys(answers[question.id] || {}).length === 4;
      const flagged = Boolean(flags[question.id]);
      link.classList.toggle('is-done', done);
      link.classList.toggle('is-flagged', flagged);
      const visible = navFilter === 'all' || (navFilter === 'unanswered' && !done) || (navFilter === 'flagged' && flagged);
      link.hidden = !visible;
      if (visible) visibleTotal += 1;
    });

    document.querySelectorAll('#question-nav .nav-group').forEach(group => {
      const hasVisible = [...group.querySelectorAll('[data-nav-id]')].some(link => !link.hidden);
      group.hidden = !hasVisible;
    });
    const emptyNote = document.querySelector('#nav-empty-note');
    if (emptyNote) emptyNote.hidden = visibleTotal > 0;

    document.querySelectorAll('[data-nav-filter]').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.navFilter === navFilter);
    });
  }

  function updateFlagButton(questionId, isFlagged) {
    const button = document.querySelector(`[data-flag-id="${questionId}"]`);
    if (!button) return;
    button.classList.toggle('is-flagged', isFlagged);
    button.setAttribute('aria-pressed', isFlagged ? 'true' : 'false');
    button.textContent = isFlagged ? '★ Đã đánh dấu' : '☆ Đánh dấu';
  }

  function scoreMessage(score) {
    if (score >= 9) return 'Nền kiến thức rất chắc. Hãy rà lại vài điểm nhỏ để giữ độ chính xác.';
    if (score >= 7) return 'Bạn đang đi đúng hướng. Ôn trúng các chủ đề bên dưới sẽ tăng điểm nhanh.';
    if (score >= 5) return 'Đã có nền tảng, nhưng còn vài mảng kiến thức cần nối lại có hệ thống.';
    return 'Nên học lại theo nhóm bài, làm flashcard rồi luyện lại các câu trong Sổ lỗi.';
  }

  function detailCard(detail, hiddenInitially) {
    const statusBadge = detail.correct
      ? '<span class="status-pill status-pill--ok">Đúng</span>'
      : '<span class="status-pill status-pill--bad">Cần xem lại</span>';
    let body = `<div class="answer-compare"><p><span>Bạn chọn</span>${escapeHtml(detail.userAnswer)}</p><p><span>Đáp án</span>${escapeHtml(detail.correctAnswer)}</p></div>`;
    if (detail.statementResults) {
      const rows = detail.correct ? detail.statementResults : detail.statementResults.filter(item => !item.correct);
      body += `<div class="statement-review">${rows.map(item => `<p><strong>${String.fromCharCode(97 + detail.statementResults.indexOf(item))}) ${item.expected ? 'Đúng' : 'Sai'}:</strong> ${escapeHtml(item.explanation)}</p>`).join('')}</div>`;
    } else {
      body += `<p class="explanation">${escapeHtml(detail.question.explanation)}</p>`;
    }
    const jumpBtn = detail.lesson
      ? `<button type="button" class="jump-lesson-btn" data-jump-lesson="${detail.lesson}">Ôn lại Bài ${detail.lesson} →</button>`
      : '';
    return `<article class="review-item${detail.correct ? ' is-correct' : ' is-incorrect'}" data-correct="${detail.correct ? '1' : '0'}"${hiddenInitially ? ' hidden' : ''}><header><span>${detail.section} · Câu ${detail.number}${detail.lesson ? ` · Bài ${detail.lesson}` : ''} ${statusBadge}</span><strong>${detail.points.toString().replace('.', ',')} điểm</strong></header><h3>${escapeHtml(detail.question.text)}</h3>${questionImage(detail.question)}${body}<div class="review-item__footer"><p class="topic-tag">Chủ đề: ${escapeHtml(detail.question.topic || 'Tổng hợp')}</p>${jumpBtn}</div></article>`;
  }

  function setReviewFilter(mode) {
    document.querySelectorAll('[data-review-filter]').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.reviewFilter === mode);
    });
    document.querySelectorAll('.review-item').forEach(card => {
      if (mode === 'all') card.hidden = false;
      else card.hidden = card.dataset.correct === '1';
    });
  }

  function spawnConfetti() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#dff24a', '#1d5c68', '#c3482d', '#102a2e', '#f5b700'];
    const wrap = document.createElement('div');
    wrap.className = 'confetti-layer';
    wrap.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 60; i += 1) {
      const piece = document.createElement('span');
      piece.className = 'confetti';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.animationDelay = `${Math.random() * 0.5}s`;
      piece.style.animationDuration = `${1.9 + Math.random() * 0.8}s`;
      wrap.appendChild(piece);
    }
    document.body.appendChild(wrap);
    setTimeout(() => wrap.remove(), 2900);
  }

  function renderResults(exam, result, extra = {}) {
    const weakTopics = result.weakTopics.length
      ? result.weakTopics.slice(0, 6).map(item => `<li><span>${escapeHtml(item.topic)}</span><strong>${item.count} câu</strong></li>`).join('')
      : '<li><span>Không có chủ đề yếu nổi bật</span><strong>0 câu</strong></li>';

    const weakLessonsHtml = (result.weakLessons || []).length
      ? `<div class="weak-lessons"><h3>Bài học cần ôn lại</h3><ul>${result.weakLessons.map(item => `<li><button type="button" class="weak-lesson-link" data-jump-lesson="${item.lesson}"><span><strong>Bài ${item.lesson}</strong> · ${escapeHtml(item.title)}</span><strong>${item.count} lỗi →</strong></button></li>`).join('')}</ul></div>`
      : '';

    const hasIncorrect = result.incorrect.length > 0;
    const allCardsHtml = result.details.map(detail => detailCard(detail, hasIncorrect && detail.correct)).join('');
    const reviewBody = hasIncorrect
      ? allCardsHtml
      : `<div class="perfect"><strong>Trọn vẹn 10 điểm.</strong><p>Bạn không có câu sai trong lượt làm này. Bạn vẫn có thể bấm "Xem tất cả" để rà lại lời giải chi tiết.</p></div>${allCardsHtml}`;

    const isLessonExam = exam.scoringMode === 'lesson';
    const isScaled = exam.scoringMode === 'mixed' || exam.scoringMode === 'adaptive';
    const totalCount = totalQuestionCount(exam);

    let actions = '<button class="button button--primary" type="button" data-result-action="retry">Làm lại đề này</button><button class="button button--dark" type="button" data-result-action="new">Tạo đề mới</button><button class="button button--quiet" type="button" data-result-action="home">Chọn đề khác</button>';
    if (exam.kind === 'challenge' || exam.kind === 'daily') {
      const nextTry = (extra.attemptNo || 1) + 1;
      actions = `<button class="button button--primary" type="button" data-result-action="retry">Làm lại (lượt #${nextTry} vẫn được báo)</button><button class="button button--quiet" type="button" data-result-action="home">Về trang chủ</button>`;
    } else if (exam.kind === 'quick') {
      actions = '<button class="button button--primary" type="button" data-start="quick">Luyện nhanh tiếp</button><button class="button button--quiet" type="button" data-result-action="home">Về trang chủ</button>';
    } else if (isLessonExam || (exam.kind === 'lesson' && isScaled)) {
      actions = '<button class="button button--primary" type="button" data-result-action="retry">Làm lại bài này</button><button class="button button--dark" type="button" data-result-action="new-selected">Tạo đề khác cùng phạm vi</button><button class="button button--quiet" type="button" data-result-action="home">Chọn bài khác</button>';
    } else if (exam.kind === 'mistakes') {
      actions = '<button class="button button--primary" type="button" data-start="mistakes">Ôn tiếp Sổ lỗi</button><button class="button button--dark" type="button" data-view="history">Xem Thành tích &amp; Sổ lỗi</button><button class="button button--quiet" type="button" data-result-action="home">Về trang chủ</button>';
    }

    let breakdown = '';
    if (isLessonExam) {
      const scopeLabel = exam.challengeCode
        ? `Phòng ${exam.challengeCode}`
        : (exam.selectedLessons || []).map(number => `Bài ${number}`).join(', ');
      breakdown = `<div><span>Đúng</span><strong>${result.correctCount} / ${totalCount} câu</strong></div><div><span>Sai hoặc bỏ trống</span><strong>${result.incorrect.length} câu</strong></div><div><span>Phạm vi</span><strong>${escapeHtml(scopeLabel)}</strong></div><div><span>Câu cần xem lại</span><strong>${result.incorrect.length}</strong></div>`;
    } else if (isScaled) {
      breakdown = `<div><span>Phần I (TN)</span><strong>${result.sections.multipleChoice.toFixed(2).replace('.', ',')} đ</strong></div><div><span>Phần II (Đ–S)</span><strong>${result.sections.trueFalse.toFixed(2).replace('.', ',')} đ</strong></div><div><span>Phần III (Ngắn)</span><strong>${result.sections.shortAnswer.toFixed(2).replace('.', ',')} đ</strong></div><div><span>Số câu đúng</span><strong>${result.correctCount} / ${totalCount}</strong></div>`;
    } else {
      breakdown = `<div><span>Phần I</span><strong>${result.sections.multipleChoice.toFixed(2).replace('.', ',')} / 4,5</strong></div><div><span>Phần II</span><strong>${result.sections.trueFalse.toFixed(2).replace('.', ',')} / 4,0</strong></div><div><span>Phần III</span><strong>${result.sections.shortAnswer.toFixed(2).replace('.', ',')} / 1,5</strong></div><div><span>Câu cần xem lại</span><strong>${result.incorrect.length}</strong></div>`;
    }

    const removedBanner = extra.removedMistakesCount > 0
      ? `<div class="mastered-banner">Bạn vừa khắc phục được <strong>${extra.removedMistakesCount}</strong> câu hỏi khỏi Sổ lỗi!</div>`
      : '';

    const badgesHtml = (extra.newBadges || []).length
      ? `<div class="reward-badges">${extra.newBadges.map(b => `<span>${b.icon} Mở khóa: <strong>${escapeHtml(b.title)}</strong></span>`).join('')}</div>`
      : '';
    const rewardStrip = typeof extra.xpGained === 'number'
      ? `<div class="reward-strip">
          <div>
            <strong>+${extra.xpGained} XP</strong>
            ${extra.levelUp ? `<span class="level-up-pill">🎉 Lên cấp ${extra.levelInfo.level}: ${escapeHtml(extra.levelInfo.title)}</span>` : `<span>Cấp ${extra.levelInfo.level} · ${escapeHtml(extra.levelInfo.title)}</span>`}
          </div>
          ${badgesHtml}
        </div>`
      : '';

    document.querySelector('#result-content').innerHTML = `
      ${removedBanner}
      ${rewardStrip}
      <header class="result-hero">
        <div><p class="eyebrow">Kết quả · ${escapeHtml(exam.title)}</p><h1 id="result-title">${result.total.toFixed(2).replace('.', ',')}<span>/10</span></h1><p>${scoreMessage(result.total)}</p></div>
        <div class="result-actions">${actions}</div>
      </header>
      <section class="score-breakdown" aria-label="Điểm theo phần">
        ${breakdown}
      </section>
      <div class="result-grid">
        <aside class="weak-topics">
          ${weakLessonsHtml}
          <p class="eyebrow">Nên học kĩ</p>
          <h2>Chủ đề mất điểm</h2>
          <ul>${weakTopics}</ul>
          <p>Mọi câu làm sai đã được lưu tự động vào mục <strong>Thành tích</strong> để bạn luyện lại sau 1–3–7 ngày.</p>
        </aside>
        <section class="review-list" aria-labelledby="review-title">
          <div class="review-heading">
            <div>
              <p class="eyebrow">Soi từng lỗi &amp; lời giải</p>
              <h2 id="review-title">${hasIncorrect ? `Các câu cần xem lại (${result.incorrect.length})` : 'Bài làm hoàn hảo'}</h2>
            </div>
            <div class="review-filters" role="group" aria-label="Lọc câu trả lời">
              <button type="button" data-review-filter="incorrect" class="${hasIncorrect ? 'is-active' : ''}">Chỉ câu sai (${result.incorrect.length})</button>
              <button type="button" data-review-filter="all" class="${hasIncorrect ? '' : 'is-active'}">Xem tất cả (${result.details.length})</button>
            </div>
          </div>
          ${reviewBody}
        </section>
      </div>`;

    if (result.total >= 8) {
      spawnConfetti();
    }
  }

  function buildLessonDeck(lesson) {
    const cards = [];
    (lesson.concepts || []).forEach(c => {
      cards.push({ tag: 'Khái niệm', front: c.term, back: c.definition });
    });
    (lesson.equations || []).forEach(eq => {
      cards.push({ tag: 'Phương trình / Công thức', front: eq.formula, back: eq.note });
    });
    (lesson.tips || []).slice(0, 2).forEach((tip, i) => {
      cards.push({ tag: 'Mẹo nhớ nhanh', front: `Gợi ý nhớ số ${i + 1} · Bài ${lesson.number}`, back: tip });
    });
    (lesson.pitfalls || []).slice(0, 2).forEach((pitfall, i) => {
      cards.push({ tag: 'Cảnh báo bẫy', front: `Bẫy thường gặp #${i + 1} · Bài ${lesson.number}`, back: pitfall });
    });
    return cards;
  }

  function renderFlashcardInner() {
    const box = document.querySelector('#flashcard-box');
    if (!box || !flashcardState.cards.length) return;
    const card = flashcardState.cards[flashcardState.index];
    const total = flashcardState.cards.length;
    box.innerHTML = `
      <div class="flashcard-head">
        <div><p class="eyebrow">Truy hồi chủ động · ${escapeHtml(card.tag)}</p><h3>Thẻ ghi nhớ (${flashcardState.index + 1}/${total})</h3></div>
        <div class="flashcard-controls">
          <button type="button" class="button button--quiet" data-fc-action="prev" aria-label="Thẻ trước">← Trước</button>
          <button type="button" class="button button--quiet" data-fc-action="next" aria-label="Thẻ sau">Sau →</button>
          <button type="button" class="button button--quiet" data-fc-action="shuffle">Xáo thẻ</button>
        </div>
      </div>
      <button type="button" class="flashcard-card${flashcardState.flipped ? ' is-flipped' : ''}" data-fc-action="flip" aria-live="polite">
        <span class="flashcard-card__side">${flashcardState.flipped ? 'ĐÁP ÁN / GIẢI THÍCH' : 'CÂU HỎI GỢI NHỚ (Bấm để lật)'}</span>
        <strong>${escapeHtml(flashcardState.flipped ? card.back : card.front)}</strong>
      </button>`;
  }

  function handleFlashcardAction(action) {
    const total = flashcardState.cards.length;
    if (!total) return;
    if (action === 'flip') flashcardState.flipped = !flashcardState.flipped;
    if (action === 'prev') {
      flashcardState.index = (flashcardState.index - 1 + total) % total;
      flashcardState.flipped = false;
    }
    if (action === 'next') {
      flashcardState.index = (flashcardState.index + 1) % total;
      flashcardState.flipped = false;
    }
    if (action === 'shuffle') {
      const copy = [...flashcardState.cards];
      for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      flashcardState.cards = copy;
      flashcardState.index = 0;
      flashcardState.flipped = false;
    }
    renderFlashcardInner();
  }

  function renderKnowledgeList(activeNumber) {
    document.querySelector('#knowledge-list').innerHTML = window.CHEM_LESSONS.lessons.map(lesson => `
      <button type="button" data-knowledge-lesson="${lesson.number}" class="${lesson.number === activeNumber ? 'is-active' : ''}">
        <span>Bài ${lesson.number}</span><strong>${escapeHtml(lesson.title)}</strong>
      </button>`).join('');
  }

  function renderKnowledgeLesson(number) {
    const lesson = window.CHEM_LESSONS.lessons.find(item => item.number === Number(number));
    if (!lesson) return;
    renderKnowledgeList(lesson.number);
    flashcardState = {
      lessonNumber: lesson.number,
      cards: buildLessonDeck(lesson),
      index: 0,
      flipped: false
    };
    const concepts = lesson.concepts.map(item => `<div><dt>${escapeHtml(item.term)}</dt><dd>${escapeHtml(item.definition)}</dd></div>`).join('');
    const theory = lesson.theory.map(section => `<section><h3>${escapeHtml(section.title)}</h3><ul>${section.points.map(point => `<li>${escapeHtml(point)}</li>`).join('')}</ul></section>`).join('');
    const methods = (lesson.methods || []).length ? `<section class="problem-methods"><h2>Dạng bài và cách làm</h2><div>${lesson.methods.map(method => `<article><p class="eyebrow">${escapeHtml(method.cue)}</p><h3>${escapeHtml(method.title)}</h3><ol>${method.steps.map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ol><p><strong>Kiểm nhanh:</strong> ${escapeHtml(method.check)}</p><p><strong>Bẫy:</strong> ${escapeHtml(method.trap)}</p></article>`).join('')}</div></section>` : '';
    const equations = lesson.equations.length ? `<section class="knowledge-equations"><h2>Phương trình và công thức cần thuộc</h2>${lesson.equations.map(item => `<div><code>${escapeHtml(item.formula)}</code><p>${escapeHtml(item.note)}</p></div>`).join('')}</section>` : '';
    const sources = lesson.sources.map(source => `<a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">${escapeHtml(source.title)}</a>`).join('');
    document.querySelector('#knowledge-article').innerHTML = `
      <header><p class="eyebrow">Bài ${lesson.number} · ${escapeHtml(lesson.kicker)}</p><h2>${escapeHtml(lesson.title)}</h2><p>${escapeHtml(lesson.summary)}</p><button class="button button--primary" type="button" data-test-one-lesson="${lesson.number}">Kiểm tra riêng bài ${lesson.number}</button></header>
      <section id="flashcard-box" class="flashcard-box" aria-label="Thẻ truy hồi nhanh"></section>
      <section class="knowledge-concepts"><h2>Khái niệm trọng tâm</h2><dl>${concepts}</dl></section>
      <div class="knowledge-theory">${theory}</div>
      ${methods}
      ${equations}
      <section class="memory-panel"><div><p class="eyebrow">Mẹo ghi nhớ</p><h2>Nhớ nhanh, tránh học vẹt</h2><ul>${lesson.tips.map(tip => `<li>${escapeHtml(tip)}</li>`).join('')}</ul></div><div><p class="eyebrow">Lỗi thường gặp</p><h2>Chỗ dễ mất điểm</h2><ul>${lesson.pitfalls.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul></div></section>
      <footer class="knowledge-sources"><span>Nguồn đối chiếu</span>${sources}</footer>`;
    renderFlashcardInner();
  }

  function renderStudyGuide() {
    const guide = window.CHEM_STUDY_GUIDE;
    const principles = guide.principles.map(item => `<article><span>${escapeHtml(item.number)}</span><div><h2>${escapeHtml(item.title)}</h2><p>${escapeHtml(item.description)}</p><ul>${item.actions.map(action => `<li>${escapeHtml(action)}</li>`).join('')}</ul></div></article>`).join('');
    const schedule = guide.schedule.map(item => `<div><strong>${escapeHtml(item.day)}</strong><span>${escapeHtml(item.focus)}</span><p>${escapeHtml(item.task)}</p></div>`).join('');
    const checklist = guide.examChecklist.map(item => `<li>${escapeHtml(item)}</li>`).join('');
    const quickWins = guide.quickWins.map(item => `<article><span>Bài ${item.lesson}</span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.method)}</p></article>`).join('');
    document.querySelector('#study-content').innerHTML = `
      <div id="molar-calc-slot"></div>
      <section class="study-principles">${principles}</section>
      <section class="quick-wins"><header><p class="eyebrow">Nhận dạng trong 10 giây</p><h2>Lối vào nhanh cho từng bài</h2></header><div>${quickWins}</div></section>
      <section class="study-schedule"><header><p class="eyebrow">Kế hoạch 7 ngày</p><h2>Ôn xen kẽ, không dồn một mạch</h2></header><div>${schedule}</div></section>
      <section class="exam-checklist"><div><p class="eyebrow">Trước khi nộp</p><h2>Checklist 90 giây cuối</h2></div><ol>${checklist}</ol></section>
      <footer class="knowledge-sources"><span>Nguồn phương pháp học</span>${guide.sources.map(source => `<a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">${escapeHtml(source.title)}</a>`).join('')}</footer>`;
    if (window.ChemTools) {
      window.ChemTools.renderMolarCalculator(document.querySelector('#molar-calc-slot'));
    }
  }

  function formatDateTime(ts) {
    try {
      return new Date(ts).toLocaleString('vi-VN', {
        day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
      });
    } catch (error) {
      return '';
    }
  }

  function formatDuration(seconds) {
    const s = Math.max(0, Number(seconds) || 0);
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}p ${secs.toString().padStart(2, '0')}s`;
  }

  function renderHistoryView(history, mistakes, stats) {
    const profile = window.Profile ? window.Profile.get() : { name: '', className: '', xp: 0, streak: 0, badges: [] };
    const lv = window.Profile ? window.Profile.levelInfo(profile.xp) : { level: 1, title: 'Tân binh phòng lab', current: 0, next: 100, progress: 0 };
    const earnedSet = new Set(profile.badges || []);
    const allBadges = window.Profile ? window.Profile.BADGES : [];
    const badgesHtml = allBadges.map(b => {
      const unlocked = earnedSet.has(b.id);
      return `<article class="badge-card${unlocked ? ' is-unlocked' : ''}">
        <span class="badge-card__icon" aria-hidden="true">${b.icon}</span>
        <div>
          <strong>${escapeHtml(b.title)}</strong>
          <p>${escapeHtml(b.desc)}</p>
        </div>
      </article>`;
    }).join('');

    const tgConnected = window.TeacherReport && window.TeacherReport.isConfigured();
    const teacherName = (window.HOA11_CONFIG && window.HOA11_CONFIG.TEACHER_NAME) || 'Thầy/Cô';
    const tgBanner = tgConnected
      ? `<div class="tg-status tg-status--on">✅ Đã kết nối gửi báo cáo kết quả tự động cho <strong>${escapeHtml(teacherName)}</strong> qua Telegram.</div>`
      : `<div class="tg-status tg-status--off">ℹ️ Chưa cấu hình Telegram giáo viên (xem <code>HUONG-DAN-TELEGRAM.md</code> để bật báo cáo tự động).</div>`;

    const kindLabels = { mcq: 'Trắc nghiệm', tf: 'Đúng – Sai', short: 'Trả lời ngắn' };
    const mistakesList = mistakes.length
      ? mistakes.map(item => {
          const q = item.question;
          const jumpBtn = q.lesson
            ? `<button type="button" class="jump-lesson-btn" data-jump-lesson="${q.lesson}">Ôn Bài ${q.lesson}</button>`
            : '';
          return `<article class="mistake-item">
            <div class="mistake-item__meta">
              <span>${kindLabels[item.kind] || 'Câu hỏi'}${q.lesson ? ` · Bài ${q.lesson}` : ''} · Sai ${item.wrongCount} lần</span>
              <div>${jumpBtn}<button type="button" class="button button--quiet mistake-remove-btn" data-remove-mistake="${escapeHtml(item.key)}">Đã nhớ</button></div>
            </div>
            <h3>${escapeHtml(q.text)}</h3>
            <p class="explanation">${escapeHtml(q.explanation || (q.explanations ? q.explanations.join(' | ') : ''))}</p>
          </article>`;
        }).join('')
      : '<div class="empty-state"><p>Sổ lỗi đang trống. Những câu bạn làm sai hoặc bỏ trống khi nộp đề sẽ tự động được lưu tại đây để ôn lại.</p></div>';

    const historyList = history.length
      ? history.map(entry => {
          const weakText = (entry.weakLessons || []).length
            ? `Cần ôn: ${entry.weakLessons.map(w => `Bài ${w.lesson}`).join(', ')}`
            : 'Vững kiến thức';
          return `<article class="history-row">
            <div>
              <strong>${escapeHtml(entry.title)}</strong>
              <p>Mã ${escapeHtml(entry.code)} · ${formatDateTime(entry.timestamp)} · ${formatDuration(entry.elapsedSeconds)} · ${escapeHtml(weakText)}</p>
            </div>
            <div class="history-row__score">
              <strong>${Number(entry.total).toFixed(2).replace('.', ',')}/10</strong>
              <span>${entry.correctCount}/${entry.totalQuestions} câu đúng</span>
            </div>
          </article>`;
        }).join('')
      : '<div class="empty-state"><p>Chưa có lượt nộp bài nào được ghi lại.</p></div>';

    document.querySelector('#history-content').innerHTML = `
      <header class="study-hero">
        <div><p class="eyebrow">Hồ sơ học tập · XP &amp; Huy hiệu</p><h1 id="history-title">Thành tích và Sổ lỗi.</h1></div>
        <p>Theo dõi cấp bậc, chuỗi ngày học liên tiếp, huy hiệu mở khóa, danh sách câu hay sai và lịch sử 30 lượt nộp gần nhất.</p>
      </header>

      <section class="profile-card" aria-label="Hồ sơ học sinh">
        <div class="profile-card__main">
          <div>
            <p class="eyebrow">Cấp ${lv.level} · ${escapeHtml(lv.title)}</p>
            <h2>${escapeHtml(profile.name || 'Chưa nhập tên')} ${profile.className ? `<small>· Lớp ${escapeHtml(profile.className)}</small>` : ''}</h2>
            <p class="profile-card__streak">🔥 Chuỗi học: <strong>${profile.streak || 0} ngày</strong> · Tổng XP: <strong>${profile.xp || 0}</strong></p>
          </div>
          <button type="button" class="button button--quiet" data-edit-profile>${profile.name ? 'Đổi tên / lớp' : 'Nhập tên'}</button>
        </div>
        <div class="xp-bar-wrap">
          <div class="xp-bar" aria-hidden="true"><span style="width: ${lv.progress}%"></span></div>
          <small>${lv.next ? `${lv.current}/${lv.next} XP tới cấp tiếp theo` : 'Đã đạt cấp tối đa!'}</small>
        </div>
      </section>

      ${tgBanner}

      <section class="history-stats" aria-label="Thống kê luyện tập">
        <div><span>Số lượt đã nộp</span><strong>${stats.attemptCount}</strong></div>
        <div><span>Điểm trung bình</span><strong>${stats.attemptCount ? stats.averageScore.toFixed(2).replace('.', ',') : '—'}</strong></div>
        <div><span>Điểm cao nhất</span><strong>${stats.attemptCount ? stats.bestScore.toFixed(2).replace('.', ',') : '—'}</strong></div>
        <div><span>Câu trong sổ lỗi</span><strong>${stats.mistakeCount}</strong></div>
      </section>

      <section class="badges-section" aria-labelledby="badges-heading">
        <div class="section-bar">
          <div><p class="eyebrow">Bộ sưu tập</p><h2 id="badges-heading">Huy hiệu (${earnedSet.size}/${allBadges.length})</h2></div>
        </div>
        <div class="badge-grid">${badgesHtml}</div>
      </section>

      <section class="mistakes-section" aria-labelledby="mistakes-heading">
        <div class="section-bar">
          <div><p class="eyebrow">Ưu tiên làm lại</p><h2 id="mistakes-heading">Sổ lỗi cá nhân (${mistakes.length})</h2></div>
          <div class="section-bar__actions">
            ${mistakes.length ? '<button type="button" class="button button--primary" data-start="mistakes">Luyện ngay các câu sai</button><button type="button" class="button button--quiet" data-clear-mistakes>Xóa sổ lỗi</button>' : ''}
          </div>
        </div>
        <div class="mistakes-list">${mistakesList}</div>
      </section>

      <section class="attempts-section" aria-labelledby="attempts-heading">
        <div class="section-bar">
          <div><p class="eyebrow">30 lượt gần nhất</p><h2 id="attempts-heading">Lịch sử làm bài</h2></div>
          <div class="section-bar__actions">
            ${history.length ? '<button type="button" class="button button--quiet" data-clear-history>Xóa lịch sử</button>' : ''}
          </div>
        </div>
        <div class="history-list">${historyList}</div>
      </section>

      <section class="donate-banner-card">
        <div>
          <p class="eyebrow">Đồng hành cùng tác giả</p>
          <h3>Thích Trạm Hóa 11? Gửi lời chúc hoặc mời tác giả ly cà phê ♥</h3>
          <p>Web hoàn toàn miễn phí cho học sinh và giáo viên sử dụng.</p>
        </div>
        <button type="button" class="button button--primary" data-open-donate>Mở mã QR ủng hộ</button>
      </section>`;
  }

  window.ExamUI = {
    renderExam,
    collectAnswers,
    updateProgress,
    updateFlagButton,
    renderResults,
    setReviewFilter,
    renderKnowledgeLesson,
    handleFlashcardAction,
    renderStudyGuide,
    renderHistoryView,
    completedCount,
    totalQuestionCount,
    normalizeText,
    showToast
  };
})();
