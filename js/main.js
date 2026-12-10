/* Điều phối các màn hình, đồng hồ, cờ đánh dấu, sổ lỗi, lịch sử và vòng đời làm bài. */
(function () {
  const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (textWalker.nextNode()) {
    textWalker.currentNode.nodeValue = textWalker.currentNode.nodeValue.normalize('NFC');
  }

  const views = {
    home: document.querySelector('#home-view'),
    knowledge: document.querySelector('#knowledge-view'),
    study: document.querySelector('#study-view'),
    history: document.querySelector('#history-view'),
    exam: document.querySelector('#exam-view'),
    result: document.querySelector('#result-view')
  };
  const form = document.querySelector('#exam-form');
  const timer = document.querySelector('#timer');
  let currentExam = null;
  let currentAnswers = {};
  let currentFlags = {};
  let currentNavFilter = 'all';
  let startedAt = null;
  let timerHandle = null;

  function showView(name) {
    Object.entries(views).forEach(([key, element]) => {
      if (element) element.hidden = key !== name;
    });
    document.querySelectorAll('[data-view]').forEach(button => {
      const isHomeRelated = button.dataset.view === 'home' && (name === 'result' || name === 'exam');
      button.classList.toggle('is-active', button.dataset.view === name || isHomeRelated);
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function formatTime(milliseconds) {
    const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000));
    const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
    const seconds = (totalSeconds % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  }

  function updateTimer() {
    if (!currentExam || !startedAt) return;
    const duration = currentExam.durationMinutes * 60 * 1000;
    const remaining = duration - (Date.now() - startedAt);
    timer.textContent = formatTime(remaining);
    timer.classList.toggle('is-low', remaining <= 5 * 60 * 1000);
    if (remaining <= 0) {
      clearInterval(timerHandle);
      submitExam();
    }
  }

  function startTimer() {
    clearInterval(timerHandle);
    timer.hidden = false;
    updateTimer();
    timerHandle = setInterval(updateTimer, 1000);
  }

  function saveSession() {
    if (!currentExam) return;
    window.ExamState.save({
      exam: currentExam,
      answers: currentAnswers,
      flags: currentFlags,
      startedAt
    });
  }

  function beginExam(exam, answers = {}, restoredStart, flags = {}) {
    currentExam = exam;
    currentAnswers = answers;
    currentFlags = flags || {};
    currentNavFilter = 'all';
    startedAt = restoredStart || Date.now();
    window.ExamUI.renderExam(exam, answers, currentFlags);
    window.ExamUI.updateProgress(exam, answers, currentFlags, currentNavFilter);
    showView('exam');
    startTimer();
    saveSession();
  }

  function resolveExam(key) {
    if (key === 'practice') return window.ExamState.buildPracticeExam();
    if (key === 'semester') return window.ExamState.buildSemesterExam();
    if (key === 'mistakes') return window.ExamState.buildMistakeExam();
    const fixed = window.CHEM_EXAMS[key];
    if (!fixed) throw new Error('Không tìm thấy đề thi được chọn.');
    const shuffleToggle = document.querySelector('#shuffle-fixed-choices');
    const shuffleChoices = shuffleToggle ? shuffleToggle.checked : true;
    return window.ExamState.prepareExam(fixed, { shuffleChoices });
  }

  function renderResume() {
    const saved = window.ExamState.readSaved();
    const panel = document.querySelector('#resume-panel');
    if (!saved.exam || !saved.startedAt) {
      panel.hidden = true;
      panel.innerHTML = '';
      return;
    }
    const done = window.ExamUI.completedCount(saved.exam, saved.answers || {});
    const total = window.ExamUI.totalQuestionCount(saved.exam);
    panel.innerHTML = `<div><p class="eyebrow">Bài đang làm</p><h2>${saved.exam.title}</h2><p>Đã hoàn tất ${done}/${total} câu. Đồng hồ sẽ tiếp tục từ thời điểm đã lưu.</p></div><button class="button button--primary" type="button" data-resume>Tiếp tục làm</button>`;
    panel.hidden = false;
    panel.querySelector('[data-resume]').addEventListener('click', () => {
      beginExam(saved.exam, saved.answers || {}, saved.startedAt, saved.flags || {});
    });
  }

  function renderMistakeBanner() {
    const banner = document.querySelector('#mistake-banner');
    if (!banner) return;
    const mistakes = window.ExamState.getMistakes();
    if (!mistakes.length) {
      banner.hidden = true;
      banner.innerHTML = '';
      return;
    }
    const practiceCount = Math.min(15, mistakes.length);
    banner.innerHTML = `<div><p class="eyebrow">Sổ lỗi cá nhân</p><h2>Bạn đang có ${mistakes.length} câu cần khắc phục</h2><p>Làm đúng câu trong lượt ôn sổ lỗi sẽ tự động gỡ khỏi danh sách này.</p></div><div class="mistake-banner__actions"><button class="button button--primary" type="button" data-start="mistakes">Ôn ngay ${practiceCount} câu sai</button><button class="button button--quiet" type="button" data-view="history">Mở sổ lỗi</button></div>`;
    banner.hidden = false;
  }

  function goHome() {
    clearInterval(timerHandle);
    timer.hidden = true;
    document.querySelector('#active-exam-label').textContent = 'Sẵn sàng luyện đề';
    renderResume();
    renderMistakeBanner();
    showView('home');
  }

  function goKnowledge(lessonNumber = 7) {
    clearInterval(timerHandle);
    timer.hidden = true;
    document.querySelector('#active-exam-label').textContent = 'Sổ tay 6 bài trọng tâm';
    window.ExamUI.renderKnowledgeLesson(lessonNumber);
    showView('knowledge');
  }

  function goStudy() {
    clearInterval(timerHandle);
    timer.hidden = true;
    document.querySelector('#active-exam-label').textContent = 'Phương pháp học và làm bài';
    window.ExamUI.renderStudyGuide();
    showView('study');
  }

  function goHistory() {
    clearInterval(timerHandle);
    timer.hidden = true;
    document.querySelector('#active-exam-label').textContent = 'Sổ lỗi & Lịch sử làm bài';
    window.ExamUI.renderHistoryView(
      window.ExamState.getHistory(),
      window.ExamState.getMistakes(),
      window.ExamState.getStats()
    );
    showView('history');
  }

  function submitExam() {
    if (!currentExam) return;
    currentAnswers = window.ExamUI.collectAnswers(currentExam, form);
    const elapsedSeconds = startedAt ? Math.round((Date.now() - startedAt) / 1000) : 0;
    const result = window.ExamGrading.grade(currentExam, currentAnswers);
    const attemptMeta = window.ExamState.recordAttempt(currentExam, result, elapsedSeconds);

    clearInterval(timerHandle);
    timer.hidden = true;
    window.ExamState.clear();
    window.ExamUI.renderResults(currentExam, result, attemptMeta);
    document.querySelector('#active-exam-label').textContent = `Đã chấm · ${result.total.toFixed(2).replace('.', ',')}/10`;
    showView('result');

    if (attemptMeta.removedMistakesCount > 0) {
      window.ExamUI.showToast(`Tuyệt! Đã khắc phục ${attemptMeta.removedMistakesCount} câu khỏi Sổ lỗi.`);
    }
  }

  document.addEventListener('click', event => {
    const viewButton = event.target.closest('[data-view]');
    if (viewButton) {
      if (views.exam.hidden === false) saveSession();
      const targetView = viewButton.dataset.view;
      if (targetView === 'knowledge') goKnowledge();
      if (targetView === 'study') goStudy();
      if (targetView === 'history') goHistory();
      if (targetView === 'home') goHome();
      return;
    }

    const lessonButton = event.target.closest('[data-knowledge-lesson]');
    if (lessonButton) {
      window.ExamUI.renderKnowledgeLesson(Number(lessonButton.dataset.knowledgeLesson));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const jumpLessonBtn = event.target.closest('[data-jump-lesson]');
    if (jumpLessonBtn) {
      goKnowledge(Number(jumpLessonBtn.dataset.jumpLesson));
      return;
    }

    const fcActionBtn = event.target.closest('[data-fc-action]');
    if (fcActionBtn) {
      window.ExamUI.handleFlashcardAction(fcActionBtn.dataset.fcAction);
      return;
    }

    const flagBtn = event.target.closest('[data-flag-id]');
    if (flagBtn && currentExam) {
      const qId = flagBtn.dataset.flagId;
      const next = !currentFlags[qId];
      if (next) currentFlags[qId] = true;
      else delete currentFlags[qId];
      window.ExamUI.updateFlagButton(qId, next);
      window.ExamUI.updateProgress(currentExam, currentAnswers, currentFlags, currentNavFilter);
      saveSession();
      window.ExamUI.showToast(next ? 'Đã đánh dấu câu hỏi để xem lại.' : 'Đã bỏ đánh dấu câu hỏi.');
      return;
    }

    const navFilterBtn = event.target.closest('[data-nav-filter]');
    if (navFilterBtn && currentExam) {
      currentNavFilter = navFilterBtn.dataset.navFilter;
      window.ExamUI.updateProgress(currentExam, currentAnswers, currentFlags, currentNavFilter);
      return;
    }

    const reviewFilterBtn = event.target.closest('[data-review-filter]');
    if (reviewFilterBtn) {
      window.ExamUI.setReviewFilter(reviewFilterBtn.dataset.reviewFilter);
      return;
    }

    const oneLessonTest = event.target.closest('[data-test-one-lesson]');
    if (oneLessonTest) {
      window.ExamState.clear();
      beginExam(window.ExamState.buildLessonExam([Number(oneLessonTest.dataset.testOneLesson)]));
      return;
    }

    const selectAllLessons = event.target.closest('[data-select-all-lessons]');
    if (selectAllLessons) {
      document.querySelectorAll('#lesson-test-form input[name="lesson"]').forEach(input => { input.checked = true; });
      document.querySelector('#lesson-form-error').hidden = true;
      return;
    }

    const start = event.target.closest('[data-start]');
    if (start) {
      try {
        const exam = resolveExam(start.dataset.start);
        window.ExamState.clear();
        beginExam(exam);
      } catch (error) {
        window.ExamUI.showToast(error.message || 'Không thể tạo đề.');
      }
      return;
    }

    const removeMistakeBtn = event.target.closest('[data-remove-mistake]');
    if (removeMistakeBtn) {
      window.ExamState.removeMistake(removeMistakeBtn.dataset.removeMistake);
      goHistory();
      window.ExamUI.showToast('Đã gỡ câu hỏi khỏi Sổ lỗi.');
      return;
    }

    if (event.target.closest('[data-clear-mistakes]')) {
      window.ExamState.clearMistakes();
      goHistory();
      window.ExamUI.showToast('Đã xóa toàn bộ Sổ lỗi.');
      return;
    }

    if (event.target.closest('[data-clear-history]')) {
      window.ExamState.clearHistory();
      goHistory();
      window.ExamUI.showToast('Đã xóa lịch sử làm bài.');
      return;
    }

    const home = event.target.closest('[data-action="home"]');
    if (home) {
      if (views.exam.hidden === false) saveSession();
      goHome();
      return;
    }

    const resultAction = event.target.closest('[data-result-action]');
    if (!resultAction || !currentExam) return;
    const action = resultAction.dataset.resultAction;
    if (action === 'retry') {
      beginExam(window.ExamState.prepareExam(currentExam, { shuffleChoices: false }), {}, Date.now(), {});
    } else if (action === 'new') {
      const nextExam = currentExam.kind === 'semester'
        ? window.ExamState.buildSemesterExam()
        : window.ExamState.buildPracticeExam();
      beginExam(nextExam, {}, Date.now(), {});
    } else if (action === 'new-selected') {
      beginExam(
        window.ExamState.buildLessonExam(currentExam.selectedLessons, currentExam.lessonOptions || {}),
        {},
        Date.now(),
        {}
      );
    } else if (action === 'home') {
      goHome();
    }
  });

  form.addEventListener('input', () => {
    if (!currentExam) return;
    currentAnswers = window.ExamUI.collectAnswers(currentExam, form);
    window.ExamUI.updateProgress(currentExam, currentAnswers, currentFlags, currentNavFilter);
    saveSession();
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    submitExam();
  });

  document.querySelector('#lesson-test-form').addEventListener('submit', event => {
    event.preventDefault();
    const formEl = event.currentTarget;
    const selectedLessons = [...formEl.querySelectorAll('input[name="lesson"]:checked')].map(input => Number(input.value));
    const error = document.querySelector('#lesson-form-error');
    if (!selectedLessons.length) {
      error.hidden = false;
      return;
    }
    const count = Number(formEl.querySelector('input[name="lessonCount"]:checked')?.value || 12);
    const mode = formEl.querySelector('input[name="lessonMode"]:checked')?.value || 'mcq';
    error.hidden = true;
    window.ExamState.clear();
    beginExam(window.ExamState.buildLessonExam(selectedLessons, { count, mode }));
  });

  window.addEventListener('beforeunload', saveSession);
  goHome();
})();
