/* Trạng thái, lưu bài và tạo đề luyện mới. */
(function () {
  const STORAGE_KEY = 'hoa11-luyen-thi-v1';

  function shuffle(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function rekey(items, prefix) {
    return items.map((item, index) => ({ ...clone(item), id: `${prefix}-${index + 1}` }));
  }

  function buildPracticeExam() {
    const source = window.CHEM_EXAMS;
    const seed = Date.now().toString(36);
    const multipleChoice = rekey(shuffle([...source.exam1.multipleChoice, ...source.exam2.multipleChoice]).slice(0, 18), `practice-${seed}-m`);
    const trueFalse = rekey(shuffle([...source.exam1.trueFalse, ...source.exam2.trueFalse]).slice(0, 4), `practice-${seed}-t`);
    const shortAnswer = rekey(shuffle([...source.exam1.shortAnswer, ...source.exam2.shortAnswer]).slice(0, 6), `practice-${seed}-s`);
    return {
      id: `practice-${seed}`,
      code: seed.slice(-4).toUpperCase(),
      title: 'Đề luyện mới',
      subtitle: 'Tạo ngẫu nhiên đúng cấu trúc đề học kì I',
      durationMinutes: 50,
      atoms: 'H = 1; C = 12; N = 14; O = 16; S = 32; Fe = 56.',
      source: 'Tổng hợp từ ngân hàng câu hỏi của hai đề mẫu',
      multipleChoice,
      trueFalse,
      shortAnswer
    };
  }

  function buildLessonExam(selectedLessons) {
    const normalizedLessons = [...new Set(selectedLessons.map(Number))].sort((a, b) => a - b);
    const seed = Date.now().toString(36);
    const lessonData = window.CHEM_LESSONS.lessons.filter(lesson => normalizedLessons.includes(lesson.number));
    if (!lessonData.length) throw new Error('Cần chọn ít nhất một bài học.');
    const targetCount = Math.min(12, lessonData.reduce((sum, lesson) => sum + lesson.questions.length, 0));
    const baseCount = Math.floor(targetCount / lessonData.length);
    const extraLessons = new Set(shuffle(lessonData.map(lesson => lesson.number)).slice(0, targetCount % lessonData.length));
    const balancedSelection = lessonData.flatMap(lesson => {
      const count = baseCount + (extraLessons.has(lesson.number) ? 1 : 0);
      return shuffle(lesson.questions).slice(0, count);
    });
    const multipleChoice = rekey(shuffle(balancedSelection), `lesson-${seed}-m`);
    const lessonLabel = normalizedLessons.map(number => `Bài ${number}`).join(', ');
    return {
      id: `lesson-${seed}`,
      code: seed.slice(-4).toUpperCase(),
      title: 'Kiểm tra theo bài đã chọn',
      subtitle: lessonLabel,
      durationMinutes: 15,
      atoms: 'H = 1; C = 12; N = 14; O = 16; S = 32; Fe = 56; Ba = 137.',
      source: 'Ngân hàng câu hỏi theo Hóa học 11 Kết nối tri thức',
      scoringMode: 'lesson',
      selectedLessons: normalizedLessons,
      multipleChoice,
      trueFalse: [],
      shortAnswer: []
    };
  }

  function buildSemesterExam() {
    const seed = Date.now().toString(36);
    const lessonData = window.CHEM_LESSONS.lessons;
    const multipleChoice = rekey(shuffle(lessonData.flatMap(lesson => shuffle(lesson.questions).slice(0, 3))), `semester-${seed}-m`);
    const trueFalse = rekey(shuffle(lessonData).slice(0, 4).map(lesson => shuffle(lesson.trueFalse || [])[0]), `semester-${seed}-t`);
    const shortAnswer = rekey(lessonData.map(lesson => shuffle(lesson.shortAnswer || [])[0]), `semester-${seed}-s`);
    if (trueFalse.some(item => !item) || shortAnswer.some(item => !item)) {
      throw new Error('Ngân hàng đề cuối kì chưa đủ câu hỏi.');
    }
    return {
      id: `semester-${seed}`,
      kind: 'semester',
      code: seed.slice(-4).toUpperCase(),
      title: 'Đề cuối kì I tổng hợp',
      subtitle: 'Bài 7, 8, 10, 11, 12, 13 · Cấu trúc 18 + 4 + 6',
      durationMinutes: 50,
      atoms: 'H = 1; C = 12; N = 14; O = 16; S = 32; Fe = 56; Ba = 137.',
      source: 'Ngân hàng mở rộng từ các dạng đề học kì I công khai',
      multipleChoice,
      trueFalse,
      shortAnswer
    };
  }

  function readSaved() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); }
    catch (error) { return {}; }
  }

  function save(payload) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }

  function clear() {
    localStorage.removeItem(STORAGE_KEY);
  }

  window.ExamState = { buildPracticeExam, buildLessonExam, buildSemesterExam, readSaved, save, clear };
})();
