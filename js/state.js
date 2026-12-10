/* Trạng thái, lưu bài, chống lặp, xáo trộn đáp án, lịch sử và sổ lỗi. */
(function () {
  const STORAGE_KEY = 'hoa11-luyen-thi-v1';
  const HISTORY_KEY = 'hoa11-history-v1';
  const MISTAKES_KEY = 'hoa11-mistakes-v1';
  const SEEN_KEY = 'hoa11-seen-v1';
  const MAX_HISTORY = 30;
  const MAX_SEEN = 220;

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

  function normalizeFingerprint(text) {
    return String(text ?? '')
      .normalize('NFC')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, ' ');
  }

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      /* Bỏ qua nếu bộ nhớ trình duyệt đầy. */
    }
  }

  function dedupeByText(items) {
    const seen = new Set();
    return items.filter(item => {
      if (!item || !item.text) return false;
      const fp = normalizeFingerprint(item.text);
      if (seen.has(fp)) return false;
      seen.add(fp);
      return true;
    });
  }

  function shuffleMcqOptions(question) {
    const copy = clone(question);
    if (!Array.isArray(copy.options) || copy.options.length < 2) return copy;
    const combined = copy.options.join(' ');
    if (/cả\s+[a-d]|tất cả|đều đúng|đều sai/i.test(combined)) return copy;
    const indices = shuffle(copy.options.map((_, index) => index));
    copy.options = indices.map(index => copy.options[index]);
    copy.answer = indices.indexOf(copy.answer);
    return copy;
  }

  function shuffleTrueFalseStatements(question) {
    const copy = clone(question);
    if (!Array.isArray(copy.statements) || copy.statements.length < 2) return copy;
    const indices = shuffle(copy.statements.map((_, index) => index));
    copy.statements = indices.map(index => copy.statements[index]);
    copy.answers = indices.map(index => copy.answers[index]);
    copy.explanations = indices.map(index => copy.explanations[index]);
    return copy;
  }

  function getSeenList() {
    const list = readJson(SEEN_KEY, []);
    return Array.isArray(list) ? list : [];
  }

  function getSeenSet() {
    return new Set(getSeenList());
  }

  function markSeen(exam) {
    if (!exam) return;
    const all = [...(exam.multipleChoice || []), ...(exam.trueFalse || []), ...(exam.shortAnswer || [])];
    const current = getSeenList().filter(fp => !all.some(q => normalizeFingerprint(q.text) === fp));
    const added = all.map(q => normalizeFingerprint(q.text)).filter(Boolean);
    const next = [...current, ...added].slice(-MAX_SEEN);
    writeJson(SEEN_KEY, next);
  }

  function pickFresh(pool, count, seenSet) {
    const uniquePool = dedupeByText(pool);
    const unseen = shuffle(uniquePool.filter(item => !seenSet.has(normalizeFingerprint(item.text))));
    const seen = shuffle(uniquePool.filter(item => seenSet.has(normalizeFingerprint(item.text))));
    return [...unseen, ...seen].slice(0, count);
  }

  function rekey(items, prefix) {
    return items.map((item, index) => ({ ...clone(item), id: `${prefix}-${index + 1}` }));
  }

  function collectAllPools() {
    const lessons = (window.CHEM_LESSONS && window.CHEM_LESSONS.lessons) || [];
    const exams = Object.values(window.CHEM_EXAMS || {});
    const mcq = [];
    const tf = [];
    const short = [];

    lessons.forEach(lesson => {
      (lesson.questions || []).forEach(item => mcq.push({ ...clone(item), lesson: item.lesson || lesson.number }));
      (lesson.trueFalse || []).forEach(item => tf.push({ ...clone(item), lesson: item.lesson || lesson.number }));
      (lesson.shortAnswer || []).forEach(item => short.push({ ...clone(item), lesson: item.lesson || lesson.number }));
    });

    exams.forEach(exam => {
      (exam.multipleChoice || []).forEach(item => mcq.push(clone(item)));
      (exam.trueFalse || []).forEach(item => tf.push(clone(item)));
      (exam.shortAnswer || []).forEach(item => short.push(clone(item)));
    });

    return {
      mcq: dedupeByText(mcq),
      tf: dedupeByText(tf),
      short: dedupeByText(short)
    };
  }

  function pickBalancedByLesson(pool, lessonNumbers, targetCount, seenSet) {
    const byLesson = new Map();
    lessonNumbers.forEach(num => {
      byLesson.set(num, pool.filter(item => Number(item.lesson) === Number(num)));
    });

    const chosen = [];
    const chosenFingerprints = new Set();
    const baseCount = Math.floor(targetCount / lessonNumbers.length);
    const extraLessons = new Set(shuffle(lessonNumbers).slice(0, targetCount % lessonNumbers.length));

    lessonNumbers.forEach(num => {
      const quota = baseCount + (extraLessons.has(num) ? 1 : 0);
      const picked = pickFresh(byLesson.get(num) || [], quota, seenSet);
      picked.forEach(item => {
        chosen.push(item);
        chosenFingerprints.add(normalizeFingerprint(item.text));
      });
    });

    if (chosen.length < targetCount) {
      const remainingPool = pool.filter(item =>
        lessonNumbers.includes(Number(item.lesson)) && !chosenFingerprints.has(normalizeFingerprint(item.text))
      );
      const topUp = pickFresh(remainingPool, targetCount - chosen.length, seenSet);
      chosen.push(...topUp);
    }

    return shuffle(chosen).slice(0, targetCount);
  }

  function prepareExam(exam, options = {}) {
    const { shuffleQuestions = false, shuffleChoices = true } = options;
    const copy = clone(exam);
    const mapMcq = item => (shuffleChoices ? shuffleMcqOptions(item) : item);
    const mapTf = item => (shuffleChoices ? shuffleTrueFalseStatements(item) : item);

    copy.multipleChoice = (copy.multipleChoice || []).map(mapMcq);
    copy.trueFalse = (copy.trueFalse || []).map(mapTf);
    copy.shortAnswer = copy.shortAnswer || [];

    if (shuffleQuestions) {
      copy.multipleChoice = shuffle(copy.multipleChoice);
      copy.trueFalse = shuffle(copy.trueFalse);
      copy.shortAnswer = shuffle(copy.shortAnswer);
    }
    return copy;
  }

  function buildPracticeExam() {
    const pools = collectAllPools();
    const seenSet = getSeenSet();
    const seed = Date.now().toString(36);
    const allLessons = [7, 8, 10, 11, 12, 13];

    const multipleChoice = rekey(
      pickBalancedByLesson(pools.mcq, allLessons, 18, seenSet).map(shuffleMcqOptions),
      `practice-${seed}-m`
    );
    const trueFalse = rekey(
      pickBalancedByLesson(pools.tf, allLessons, 4, seenSet).map(shuffleTrueFalseStatements),
      `practice-${seed}-t`
    );
    const shortAnswer = rekey(
      pickBalancedByLesson(pools.short, allLessons, 6, seenSet),
      `practice-${seed}-s`
    );

    return {
      id: `practice-${seed}`,
      kind: 'practice',
      code: seed.slice(-4).toUpperCase(),
      title: 'Đề luyện mới (chống lặp)',
      subtitle: 'Rút ưu tiên câu chưa làm từ 6 bộ đề và ngân hàng mở rộng · Xáo đáp án',
      durationMinutes: 50,
      atoms: 'H = 1; C = 12; N = 14; O = 16; Mg = 24; S = 32; Cl = 35,5; Ca = 40; Fe = 56; Cu = 64; Zn = 65; Ba = 137.',
      source: 'Tổng hợp chống lặp từ 6 đề chuẩn và ngân hàng 6 bài',
      multipleChoice,
      trueFalse,
      shortAnswer
    };
  }

  function buildSemesterExam() {
    const pools = collectAllPools();
    const seenSet = getSeenSet();
    const seed = Date.now().toString(36);
    const allLessons = [7, 8, 10, 11, 12, 13];

    const multipleChoice = rekey(
      pickBalancedByLesson(pools.mcq, allLessons, 18, seenSet).map(shuffleMcqOptions),
      `semester-${seed}-m`
    );
    const trueFalse = rekey(
      pickBalancedByLesson(pools.tf, allLessons, 4, seenSet).map(shuffleTrueFalseStatements),
      `semester-${seed}-t`
    );
    const shortAnswer = rekey(
      pickBalancedByLesson(pools.short, allLessons, 6, seenSet),
      `semester-${seed}-s`
    );

    if (trueFalse.length < 4 || shortAnswer.length < 6 || multipleChoice.length < 18) {
      throw new Error('Ngân hàng đề cuối kì chưa đủ câu hỏi.');
    }
    return {
      id: `semester-${seed}`,
      kind: 'semester',
      code: seed.slice(-4).toUpperCase(),
      title: 'Đề cuối kì I tổng hợp',
      subtitle: 'Bài 7, 8, 10, 11, 12, 13 · Phân bố đều 18 + 4 + 6',
      durationMinutes: 50,
      atoms: 'H = 1; C = 12; N = 14; O = 16; Mg = 24; S = 32; Cl = 35,5; Ca = 40; Fe = 56; Cu = 64; Zn = 65; Ba = 137.',
      source: 'Ngân hàng tổng hợp 6 bài Hóa học 11 Kết nối tri thức',
      multipleChoice,
      trueFalse,
      shortAnswer
    };
  }

  function buildLessonExam(selectedLessons, options = {}) {
    const normalizedLessons = [...new Set(selectedLessons.map(Number))].sort((a, b) => a - b);
    if (!normalizedLessons.length) throw new Error('Cần chọn ít nhất một bài học.');

    const targetCount = Number(options.count) === 20 ? 20 : 12;
    const mode = options.mode === 'mixed' ? 'mixed' : 'mcq';
    const seed = Date.now().toString(36);
    const pools = collectAllPools();
    const seenSet = getSeenSet();
    const lessonLabel = normalizedLessons.map(number => `Bài ${number}`).join(', ');

    if (mode === 'mcq') {
      const lessonMcqPool = pools.mcq.filter(item => normalizedLessons.includes(Number(item.lesson)));
      const actualCount = Math.min(targetCount, lessonMcqPool.length);
      const multipleChoice = rekey(
        pickBalancedByLesson(lessonMcqPool, normalizedLessons, actualCount, seenSet).map(shuffleMcqOptions),
        `lesson-${seed}-m`
      );
      return {
        id: `lesson-${seed}`,
        kind: 'lesson',
        code: seed.slice(-4).toUpperCase(),
        title: `Kiểm tra theo bài (${actualCount} câu)`,
        subtitle: lessonLabel,
        durationMinutes: actualCount >= 20 ? 25 : 15,
        atoms: 'H = 1; C = 12; N = 14; O = 16; S = 32; Fe = 56; Cu = 64; Zn = 65; Ba = 137.',
        source: 'Ngân hàng câu hỏi theo Hóa học 11 Kết nối tri thức',
        scoringMode: 'lesson',
        lessonOptions: { count: actualCount, mode: 'mcq' },
        selectedLessons: normalizedLessons,
        multipleChoice,
        trueFalse: [],
        shortAnswer: []
      };
    }

    const tfTarget = targetCount >= 20 ? 2 : 1;
    const shortTarget = targetCount >= 20 ? 4 : 3;
    const tfPool = pools.tf.filter(item => normalizedLessons.includes(Number(item.lesson)));
    const shortPool = pools.short.filter(item => normalizedLessons.includes(Number(item.lesson)));
    const mcqPool = pools.mcq.filter(item => normalizedLessons.includes(Number(item.lesson)));

    const trueFalse = rekey(
      pickBalancedByLesson(tfPool, normalizedLessons, Math.min(tfTarget, tfPool.length), seenSet).map(shuffleTrueFalseStatements),
      `lesson-${seed}-t`
    );
    const shortAnswer = rekey(
      pickBalancedByLesson(shortPool, normalizedLessons, Math.min(shortTarget, shortPool.length), seenSet),
      `lesson-${seed}-s`
    );
    const remainingForMcq = Math.max(1, targetCount - trueFalse.length - shortAnswer.length);
    const multipleChoice = rekey(
      pickBalancedByLesson(mcqPool, normalizedLessons, Math.min(remainingForMcq, mcqPool.length), seenSet).map(shuffleMcqOptions),
      `lesson-${seed}-m`
    );

    const totalActual = multipleChoice.length + trueFalse.length + shortAnswer.length;
    return {
      id: `lesson-${seed}`,
      kind: 'lesson',
      code: seed.slice(-4).toUpperCase(),
      title: `Kiểm tra hỗn hợp (${totalActual} câu)`,
      subtitle: `${lessonLabel} · Trắc nghiệm + Đúng–Sai + Trả lời ngắn`,
      durationMinutes: targetCount >= 20 ? 30 : 20,
      atoms: 'H = 1; C = 12; N = 14; O = 16; S = 32; Fe = 56; Cu = 64; Zn = 65; Ba = 137.',
      source: 'Ngân hàng câu hỏi theo Hóa học 11 Kết nối tri thức',
      scoringMode: 'mixed',
      lessonOptions: { count: targetCount, mode: 'mixed' },
      selectedLessons: normalizedLessons,
      multipleChoice,
      trueFalse,
      shortAnswer
    };
  }

  function getMistakes() {
    const list = readJson(MISTAKES_KEY, []);
    return Array.isArray(list) ? list : [];
  }

  function saveMistakes(list) {
    writeJson(MISTAKES_KEY, list);
  }

  function removeMistake(key) {
    const next = getMistakes().filter(item => item.key !== key);
    saveMistakes(next);
    return next;
  }

  function clearMistakes() {
    localStorage.removeItem(MISTAKES_KEY);
  }

  function buildMistakeExam() {
    const mistakes = getMistakes()
      .slice()
      .sort((a, b) => (b.wrongCount - a.wrongCount) || (b.lastWrongAt - a.lastWrongAt))
      .slice(0, 15);
    if (!mistakes.length) throw new Error('Sổ lỗi hiện đang trống.');

    const seed = Date.now().toString(36);
    const multipleChoice = [];
    const trueFalse = [];
    const shortAnswer = [];

    mistakes.forEach(entry => {
      const q = clone(entry.question);
      q.mistakeKey = entry.key;
      if (entry.kind === 'mcq') multipleChoice.push(shuffleMcqOptions(q));
      else if (entry.kind === 'tf') trueFalse.push(shuffleTrueFalseStatements(q));
      else if (entry.kind === 'short') shortAnswer.push(q);
    });

    const total = multipleChoice.length + trueFalse.length + shortAnswer.length;
    return {
      id: `mistakes-${seed}`,
      kind: 'mistakes',
      code: 'ERR',
      title: `Ôn lại ${total} câu hay sai`,
      subtitle: 'Rút trực tiếp từ Sổ lỗi · Làm đúng sẽ tự động đánh dấu đã khắc phục',
      durationMinutes: Math.max(10, Math.ceil(total * 1.5)),
      atoms: 'H = 1; C = 12; N = 14; O = 16; Mg = 24; S = 32; Cl = 35,5; Ca = 40; Fe = 56; Cu = 64; Zn = 65; Ba = 137.',
      source: 'Sổ lỗi cá nhân hóa',
      scoringMode: 'adaptive',
      multipleChoice: rekey(multipleChoice, `err-${seed}-m`),
      trueFalse: rekey(trueFalse, `err-${seed}-t`),
      shortAnswer: rekey(shortAnswer, `err-${seed}-s`)
    };
  }

  function getHistory() {
    const list = readJson(HISTORY_KEY, []);
    return Array.isArray(list) ? list : [];
  }

  function clearHistory() {
    localStorage.removeItem(HISTORY_KEY);
  }

  function recordAttempt(exam, result, elapsedSeconds = 0) {
    if (!exam || !result) return { removedMistakesCount: 0 };
    const totalQuestions = (exam.multipleChoice?.length || 0) + (exam.trueFalse?.length || 0) + (exam.shortAnswer?.length || 0);
    const history = getHistory();
    history.unshift({
      id: `${exam.id}-${Date.now()}`,
      examId: exam.id,
      title: exam.title,
      code: exam.code,
      kind: exam.kind || 'fixed',
      scoringMode: exam.scoringMode || 'standard',
      total: result.total,
      correctCount: result.correctCount,
      totalQuestions,
      elapsedSeconds: Math.max(0, Math.round(elapsedSeconds)),
      timestamp: Date.now(),
      weakLessons: (result.weakLessons || []).slice(0, 3)
    });
    writeJson(HISTORY_KEY, history.slice(0, MAX_HISTORY));

    const mistakes = getMistakes();
    const map = new Map(mistakes.map(item => [item.key, item]));
    let removedMistakesCount = 0;

    (result.details || []).forEach(detail => {
      const key = detail.question.mistakeKey || normalizeFingerprint(detail.question.text);
      if (!key) return;
      if (!detail.correct) {
        const existing = map.get(key);
        const storedQuestion = clone(detail.question);
        delete storedQuestion.mistakeKey;
        map.set(key, {
          key,
          kind: detail.kind,
          question: storedQuestion,
          wrongCount: existing ? existing.wrongCount + 1 : 1,
          lastWrongAt: Date.now()
        });
      } else if (exam.kind === 'mistakes' && map.has(key)) {
        map.delete(key);
        removedMistakesCount += 1;
      }
    });

    const nextMistakes = [...map.values()]
      .sort((a, b) => (b.lastWrongAt - a.lastWrongAt))
      .slice(0, 60);
    saveMistakes(nextMistakes);
    markSeen(exam);
    return { removedMistakesCount };
  }

  function getStats() {
    const history = getHistory();
    const mistakes = getMistakes();
    const seen = getSeenList();
    const attemptCount = history.length;
    const averageScore = attemptCount
      ? Math.round((history.reduce((sum, item) => sum + Number(item.total || 0), 0) / attemptCount) * 100) / 100
      : 0;
    const bestScore = attemptCount
      ? Math.max(...history.map(item => Number(item.total || 0)))
      : 0;
    return {
      attemptCount,
      averageScore,
      bestScore,
      mistakeCount: mistakes.length,
      seenCount: seen.length
    };
  }

  function readSaved() {
    return readJson(STORAGE_KEY, {});
  }

  function save(payload) {
    writeJson(STORAGE_KEY, payload);
  }

  function clear() {
    localStorage.removeItem(STORAGE_KEY);
  }

  window.ExamState = {
    prepareExam,
    buildPracticeExam,
    buildLessonExam,
    buildSemesterExam,
    buildMistakeExam,
    readSaved,
    save,
    clear,
    getHistory,
    clearHistory,
    getMistakes,
    removeMistake,
    clearMistakes,
    recordAttempt,
    getStats,
    markSeen
  };
})();
