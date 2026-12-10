/* Điều phối các màn hình, đồng hồ, cờ đánh dấu, thi đấu lớp, QuickQuiz, Telegram và vòng đời làm bài. */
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
    quiz: document.querySelector('#quiz-view'),
    exam: document.querySelector('#exam-view'),
    result: document.querySelector('#result-view')
  };
  const form = document.querySelector('#exam-form');
  const timer = document.querySelector('#timer');
  let currentExam = null;
  let currentAnswers = {};
  let currentFlags = {};
  let currentNavFilter = 'all';
  let currentTabSwitches = 0;
  let startedAt = null;
  let timerHandle = null;

  function showView(name) {
    Object.entries(views).forEach(([key, element]) => {
      if (element) element.hidden = key !== name;
    });
    document.querySelectorAll('[data-view]').forEach(button => {
      const isHomeRelated = button.dataset.view === 'home' && (name === 'result' || name === 'exam' || name === 'quiz');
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
    if (!currentExam || (currentExam.kind === 'quick' || currentExam.kind === 'daily')) return;
    window.ExamState.save({
      exam: currentExam,
      answers: currentAnswers,
      flags: currentFlags,
      tabSwitches: currentTabSwitches,
      startedAt
    });
  }

  function ensureProfile(then) {
    if (window.Profile && !window.Profile.hasName() && window.Onboarding) {
      window.Onboarding.openProfile(then);
      return;
    }
    then();
  }

  function beginExam(exam, answers = {}, restoredStart, flags = {}, tabSwitches = 0) {
    if (window.QuickQuiz) window.QuickQuiz.stop();
    currentExam = exam;
    currentAnswers = answers;
    currentFlags = flags || {};
    currentNavFilter = 'all';
    currentTabSwitches = Number(tabSwitches) || 0;
    startedAt = restoredStart || Date.now();
    window.ExamUI.renderExam(exam, answers, currentFlags);
    window.ExamUI.updateProgress(exam, answers, currentFlags, currentNavFilter);
    showView('exam');
    startTimer();
    saveSession();
  }

  function startResolvedExam(exam) {
    if (exam.kind === 'quick' || exam.kind === 'daily') {
      clearInterval(timerHandle);
      timer.hidden = true;
      currentExam = exam;
      currentAnswers = {};
      currentFlags = {};
      currentTabSwitches = 0;
      startedAt = Date.now();
      document.querySelector('#active-exam-label').textContent = exam.title;
      showView('quiz');
      window.QuickQuiz.start(exam, (answers, elapsedSeconds) => {
        finalizeAttempt(exam, answers, elapsedSeconds);
      });
      return;
    }
    beginExam(exam);
  }

  function resolveExam(key) {
    if (key === 'practice') return window.ExamState.buildPracticeExam();
    if (key === 'semester') return window.ExamState.buildSemesterExam();
    if (key === 'mistakes') return window.ExamState.buildMistakeExam();
    if (key === 'daily') return window.ExamState.buildDailyChallenge();
    if (key === 'quick') return window.ExamState.buildQuickExam();
    const fixed = window.CHEM_EXAMS[key];
    if (!fixed) throw new Error('Không tìm thấy đề thi được chọn.');
    const shuffleToggle = document.querySelector('#shuffle-fixed-choices');
    const shuffleChoices = shuffleToggle ? shuffleToggle.checked : true;
    const prepared = window.ExamState.prepareExam(fixed, { shuffleChoices });
    prepared.kind = 'fixed';
    return prepared;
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
      beginExam(saved.exam, saved.answers || {}, saved.startedAt, saved.flags || {}, saved.tabSwitches || 0);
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
    banner.innerHTML = `<div><p class="eyebrow">Sổ lỗi cá nhân</p><h2>Bạn đang có ${mistakes.length} câu cần khắc phục</h2><p>Làm đúng câu trong lượt ôn sổ lỗi sẽ tự động gỡ khỏi danh sách này.</p></div><div class="mistake-banner__actions"><button class="button button--primary" type="button" data-start="mistakes">Ôn ngay ${practiceCount} câu sai</button><button class="button button--quiet" type="button" data-view="history">Mở thành tích</button></div>`;
    banner.hidden = false;
  }

  function renderHomeProfileAndBadges() {
    const greeting = document.querySelector('#home-greeting');
    const chip = document.querySelector('#home-profile-chip');
    const profile = window.Profile ? window.Profile.get() : { name: '', xp: 0, streak: 0 };
    if (greeting) {
      greeting.textContent = profile.name
        ? `Chào ${profile.name}! · Bài 7, 8, 10, 11, 12, 13`
        : 'Chào bạn! · Bài 7, 8, 10, 11, 12, 13';
    }
    if (chip && window.Profile) {
      if (profile.name || profile.xp > 0) {
        const lv = window.Profile.levelInfo(profile.xp);
        chip.innerHTML = `<span>Cấp ${lv.level} · ${profile.xp || 0} XP</span><span>🔥 ${profile.streak || 0} ngày</span>`;
        chip.hidden = false;
      } else {
        chip.hidden = true;
      }
    }

    const history = window.ExamState.getHistory();
    const bestByExamId = {};
    history.forEach(item => {
      const prev = bestByExamId[item.examId];
      if (prev === undefined || Number(item.total) > prev) {
        bestByExamId[item.examId] = Number(item.total);
      }
    });
    document.querySelectorAll('[data-exam-card]').forEach(card => {
      const examId = card.dataset.examCard;
      const statusEl = card.querySelector('.exam-card__status');
      if (!statusEl) return;
      const best = bestByExamId[examId];
      if (best !== undefined) {
        statusEl.textContent = `✓ Đã làm · cao nhất ${best.toFixed(2).replace('.', ',')}/10`;
        statusEl.classList.add('is-completed');
      } else {
        statusEl.textContent = '28 câu · 50 phút';
        statusEl.classList.remove('is-completed');
      }
    });
  }

  function goHome() {
    clearInterval(timerHandle);
    if (window.QuickQuiz) window.QuickQuiz.stop();
    timer.hidden = true;
    document.querySelector('#active-exam-label').textContent = 'Sẵn sàng luyện đề';
    renderResume();
    renderMistakeBanner();
    renderHomeProfileAndBadges();
    showView('home');
  }

  function goKnowledge(lessonNumber = 7) {
    clearInterval(timerHandle);
    if (window.QuickQuiz) window.QuickQuiz.stop();
    timer.hidden = true;
    document.querySelector('#active-exam-label').textContent = 'Sổ tay 6 bài trọng tâm';
    window.ExamUI.renderKnowledgeLesson(lessonNumber);
    showView('knowledge');
  }

  function goStudy() {
    clearInterval(timerHandle);
    if (window.QuickQuiz) window.QuickQuiz.stop();
    timer.hidden = true;
    document.querySelector('#active-exam-label').textContent = 'Cách học & Công cụ';
    window.ExamUI.renderStudyGuide();
    showView('study');
  }

  function goHistory() {
    clearInterval(timerHandle);
    if (window.QuickQuiz) window.QuickQuiz.stop();
    timer.hidden = true;
    document.querySelector('#active-exam-label').textContent = 'Thành tích & Sổ lỗi';
    window.ExamUI.renderHistoryView(
      window.ExamState.getHistory(),
      window.ExamState.getMistakes(),
      window.ExamState.getStats()
    );
    showView('history');
  }

  function finalizeAttempt(exam, answers, elapsedSeconds) {
    clearInterval(timerHandle);
    if (window.QuickQuiz) window.QuickQuiz.stop();
    timer.hidden = true;

    const result = window.ExamGrading.grade(exam, answers);
    const attemptMeta = window.ExamState.recordAttempt(exam, result, elapsedSeconds);
    const attemptNo = (exam.kind === 'challenge' || exam.kind === 'daily')
      ? window.ExamState.nextChallengeAttempt(exam.challengeCode)
      : null;

    const rewardMeta = window.Profile
      ? window.Profile.recordResult(exam, result, {
          elapsedSeconds,
          removedMistakesCount: attemptMeta.removedMistakesCount
        })
      : {};

    window.ExamState.clear();
    window.ExamUI.renderResults(exam, result, {
      ...attemptMeta,
      ...rewardMeta,
      attemptNo
    });
    document.querySelector('#active-exam-label').textContent = `Đã chấm · ${result.total.toFixed(2).replace('.', ',')}/10`;
    showView('result');

    if (attemptMeta.removedMistakesCount > 0) {
      window.ExamUI.showToast(`Tuyệt! Đã khắc phục ${attemptMeta.removedMistakesCount} câu khỏi Sổ lỗi.`);
    }

    if (window.TeacherReport && rewardMeta.profile) {
      window.TeacherReport.sendAttempt({
        profile: rewardMeta.profile,
        exam,
        result,
        elapsedSeconds,
        tabSwitches: currentTabSwitches,
        attemptNo,
        levelInfo: rewardMeta.levelInfo
      }).then(res => {
        if (res.status === 'sent') {
          window.ExamUI.showToast('Đã gửi kết quả cho thầy/cô qua Telegram.');
        } else if (res.status === 'queued') {
          window.ExamUI.showToast('Chưa gửi được báo cáo, sẽ tự gửi lại khi có mạng.');
        }
      });
    }
  }

  function submitExam() {
    if (!currentExam) return;
    currentAnswers = window.ExamUI.collectAnswers(currentExam, form);
    const elapsedSeconds = startedAt ? Math.round((Date.now() - startedAt) / 1000) : 0;
    finalizeAttempt(currentExam, currentAnswers, elapsedSeconds);
  }

  document.addEventListener('visibilitychange', () => {
    const inExamOrQuiz = views.exam.hidden === false || (views.quiz && views.quiz.hidden === false);
    if (!inExamOrQuiz || !currentExam) return;
    if (document.hidden) {
      currentTabSwitches += 1;
      saveSession();
    } else if (currentTabSwitches > 0) {
      window.ExamUI.showToast(`Bạn đã rời trang ${currentTabSwitches} lần — được ghi nhận trong báo cáo.`);
    }
  });

  document.addEventListener('hoa11:profile-updated', () => {
    renderHomeProfileAndBadges();
    if (views.history.hidden === false) goHistory();
  });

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

    if (event.target.closest('[data-open-tour]')) {
      if (window.Onboarding) window.Onboarding.startTour();
      return;
    }

    if (event.target.closest('[data-open-donate]')) {
      if (window.Onboarding) window.Onboarding.openDonate();
      return;
    }

    if (event.target.closest('[data-edit-profile]')) {
      if (window.Onboarding) window.Onboarding.openProfile();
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
      const lessonNum = Number(oneLessonTest.dataset.testOneLesson);
      ensureProfile(() => {
        window.ExamState.clear();
        startResolvedExam(window.ExamState.buildLessonExam([lessonNum]));
      });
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
      const key = start.dataset.start;
      ensureProfile(() => {
        try {
          const exam = resolveExam(key);
          window.ExamState.clear();
          startResolvedExam(exam);
        } catch (error) {
          window.ExamUI.showToast(error.message || 'Không thể tạo đề.');
        }
      });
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
      ensureProfile(() => {
        if (currentExam.kind === 'challenge') {
          startResolvedExam(window.ExamState.buildChallengeExam(currentExam.challengeCode));
        } else if (currentExam.kind === 'daily') {
          startResolvedExam(window.ExamState.buildDailyChallenge());
        } else {
          startResolvedExam(window.ExamState.prepareExam(currentExam, { shuffleChoices: false }));
        }
      });
    } else if (action === 'new') {
      ensureProfile(() => {
        const nextExam = currentExam.kind === 'semester'
          ? window.ExamState.buildSemesterExam()
          : window.ExamState.buildPracticeExam();
        startResolvedExam(nextExam);
      });
    } else if (action === 'new-selected') {
      ensureProfile(() => {
        startResolvedExam(
          window.ExamState.buildLessonExam(currentExam.selectedLessons, currentExam.lessonOptions || {})
        );
      });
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

  const challengeForm = document.querySelector('#challenge-form');
  if (challengeForm) {
    challengeForm.addEventListener('submit', event => {
      event.preventDefault();
      const input = document.querySelector('#challenge-code');
      const errorEl = document.querySelector('#challenge-error');
      try {
        const exam = window.ExamState.buildChallengeExam(input.value);
        errorEl.hidden = true;
        ensureProfile(() => {
          window.ExamState.clear();
          startResolvedExam(exam);
        });
      } catch (error) {
        errorEl.textContent = error.message;
        errorEl.hidden = false;
        input.focus();
      }
    });
  }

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
    ensureProfile(() => {
      window.ExamState.clear();
      startResolvedExam(window.ExamState.buildLessonExam(selectedLessons, { count, mode }));
    });
  });

  window.addEventListener('beforeunload', saveSession);

  if (window.TeacherReport) {
    window.TeacherReport.flushQueue();
    const params = new URLSearchParams(window.location.search);
    if (params.get('tgtest') === '1') {
      if (!window.TeacherReport.isConfigured()) {
        window.ExamUI.showToast('Chưa điền Token/Chat ID trong js/config.js.');
      } else {
        window.TeacherReport.sendTest().then(ok => {
          window.ExamUI.showToast(ok ? 'Đã gửi tin nhắn kiểm tra tới Telegram!' : 'Gửi Telegram thất bại. Kiểm tra lại Token và Chat ID.');
        });
      }
    }
  }

  goHome();
  if (window.Onboarding) {
    window.Onboarding.maybeShowOnLoad();
  }
})();
