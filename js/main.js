/* Điều phối các màn hình, đồng hồ và vòng đời một lượt làm bài. */
(function () {
  const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (textWalker.nextNode()) {
    textWalker.currentNode.nodeValue = textWalker.currentNode.nodeValue.normalize('NFC');
  }

  const views = {
    home: document.querySelector('#home-view'),
    knowledge: document.querySelector('#knowledge-view'),
    study: document.querySelector('#study-view'),
    exam: document.querySelector('#exam-view'),
    result: document.querySelector('#result-view')
  };
  const form = document.querySelector('#exam-form');
  const timer = document.querySelector('#timer');
  let currentExam = null;
  let currentAnswers = {};
  let startedAt = null;
  let timerHandle = null;

  function showView(name) {
    Object.entries(views).forEach(([key, element]) => { element.hidden = key !== name; });
    document.querySelectorAll('[data-view]').forEach(button => button.classList.toggle('is-active', button.dataset.view === name || (name === 'result' && button.dataset.view === 'home') || (name === 'exam' && button.dataset.view === 'home')));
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
    window.ExamState.save({ exam: currentExam, answers: currentAnswers, startedAt });
  }

  function beginExam(exam, answers = {}, restoredStart) {
    currentExam = exam;
    currentAnswers = answers;
    startedAt = restoredStart || Date.now();
    window.ExamUI.renderExam(exam, answers);
    window.ExamUI.updateProgress(exam, answers);
    showView('exam');
    startTimer();
    saveSession();
  }

  function resolveExam(key) {
    if (key === 'practice') return window.ExamState.buildPracticeExam();
    if (key === 'semester') return window.ExamState.buildSemesterExam();
    return window.CHEM_EXAMS[key];
  }

  function goHome() {
    clearInterval(timerHandle);
    timer.hidden = true;
    document.querySelector('#active-exam-label').textContent = 'Sẵn sàng luyện đề';
    renderResume();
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

  function submitExam() {
    currentAnswers = window.ExamUI.collectAnswers(currentExam, form);
    const result = window.ExamGrading.grade(currentExam, currentAnswers);
    clearInterval(timerHandle);
    timer.hidden = true;
    window.ExamState.clear();
    window.ExamUI.renderResults(currentExam, result);
    document.querySelector('#active-exam-label').textContent = `Đã chấm · ${result.total.toFixed(2).replace('.', ',')}/10`;
    showView('result');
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
    panel.querySelector('[data-resume]').addEventListener('click', () => beginExam(saved.exam, saved.answers || {}, saved.startedAt));
  }

  document.addEventListener('click', event => {
    const viewButton = event.target.closest('[data-view]');
    if (viewButton) {
      if (viewButton.dataset.view === 'knowledge') goKnowledge();
      if (viewButton.dataset.view === 'study') goStudy();
      if (viewButton.dataset.view === 'home') goHome();
      return;
    }
    const lessonButton = event.target.closest('[data-knowledge-lesson]');
    if (lessonButton) {
      window.ExamUI.renderKnowledgeLesson(Number(lessonButton.dataset.knowledgeLesson));
      window.scrollTo({ top: 0, behavior: 'smooth' });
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
      window.ExamState.clear();
      beginExam(resolveExam(start.dataset.start));
      return;
    }
    const home = event.target.closest('[data-action="home"]');
    if (home) {
      if (views.exam.hidden === false) saveSession();
      goHome();
      return;
    }
    const resultAction = event.target.closest('[data-result-action]');
    if (!resultAction) return;
    const action = resultAction.dataset.resultAction;
    if (action === 'retry') beginExam(currentExam, {}, Date.now());
    if (action === 'new') beginExam(currentExam.kind === 'semester' ? window.ExamState.buildSemesterExam() : window.ExamState.buildPracticeExam(), {}, Date.now());
    if (action === 'new-selected') beginExam(window.ExamState.buildLessonExam(currentExam.selectedLessons), {}, Date.now());
    if (action === 'home') goHome();
  });

  form.addEventListener('input', () => {
    currentAnswers = window.ExamUI.collectAnswers(currentExam, form);
    window.ExamUI.updateProgress(currentExam, currentAnswers);
    saveSession();
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    submitExam();
  });

  document.querySelector('#lesson-test-form').addEventListener('submit', event => {
    event.preventDefault();
    const selectedLessons = [...event.currentTarget.querySelectorAll('input[name="lesson"]:checked')].map(input => Number(input.value));
    const error = document.querySelector('#lesson-form-error');
    if (!selectedLessons.length) {
      error.hidden = false;
      return;
    }
    error.hidden = true;
    window.ExamState.clear();
    beginExam(window.ExamState.buildLessonExam(selectedLessons));
  });

  window.addEventListener('beforeunload', saveSession);
  renderResume();
  showView('home');
})();
