/* Chấm điểm linh hoạt theo chuẩn 18–4–6, đề theo bài, đề hỗn hợp và ôn sổ lỗi. */
(function () {
  function normalizeShort(value) {
    return String(value ?? '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace(',', '.');
  }

  function trueFalsePoints(correctCount) {
    return [0, 0.1, 0.25, 0.5, 1][correctCount] || 0;
  }

  function lessonTitle(lessonNumber) {
    const lessons = (window.CHEM_LESSONS && window.CHEM_LESSONS.lessons) || [];
    const found = lessons.find(item => item.number === Number(lessonNumber));
    return found ? found.title : `Bài ${lessonNumber}`;
  }

  function grade(exam, answers) {
    const details = [];
    const scoringMode = exam.scoringMode || 'standard';
    const isLessonExam = scoringMode === 'lesson';
    const isScaled = scoringMode === 'mixed' || scoringMode === 'adaptive';

    const mcqs = exam.multipleChoice || [];
    const tfs = exam.trueFalse || [];
    const shorts = exam.shortAnswer || [];

    const totalWeight = mcqs.length * 1 + tfs.length * 4 + shorts.length * 1;
    const scale = isScaled ? (totalWeight > 0 ? 10 / totalWeight : 0) : 1;

    let multipleChoiceScore = 0;
    let trueFalseScore = 0;
    let shortAnswerScore = 0;

    const mcqUnitPoint = isLessonExam
      ? 10 / Math.max(mcqs.length, 1)
      : (isScaled ? 1 * scale : 0.25);

    mcqs.forEach((question, index) => {
      const selected = answers[question.id];
      const correct = Number(selected) === question.answer;
      const points = correct ? Math.round(mcqUnitPoint * 100) / 100 : 0;
      if (correct) multipleChoiceScore += mcqUnitPoint;
      details.push({
        kind: 'mcq',
        lesson: question.lesson || null,
        section: isLessonExam && question.lesson ? `Bài ${question.lesson}` : 'Phần I',
        number: index + 1,
        question,
        correct,
        userAnswer: selected === undefined ? 'Chưa trả lời' : `${String.fromCharCode(65 + Number(selected))}. ${question.options[Number(selected)]}`,
        correctAnswer: `${String.fromCharCode(65 + question.answer)}. ${question.options[question.answer]}`,
        points
      });
    });

    tfs.forEach((question, index) => {
      const selected = answers[question.id] || {};
      let correctCount = 0;
      const statementResults = question.statements.map((statement, statementIndex) => {
        const value = selected[statementIndex];
        const correct = value === question.answers[statementIndex];
        if (correct) correctCount += 1;
        return {
          statement,
          value,
          correct,
          expected: question.answers[statementIndex],
          explanation: question.explanations[statementIndex]
        };
      });
      const rawPoints = isScaled ? trueFalsePoints(correctCount) * 4 * scale : trueFalsePoints(correctCount);
      trueFalseScore += rawPoints;
      details.push({
        kind: 'tf',
        lesson: question.lesson || null,
        section: 'Phần II',
        number: index + 1,
        question,
        correct: correctCount === 4,
        userAnswer: statementResults.map((item, i) => `${String.fromCharCode(97 + i)}) ${item.value === undefined ? '—' : item.value ? 'Đúng' : 'Sai'}`).join(' · '),
        correctAnswer: question.answers.map((value, i) => `${String.fromCharCode(97 + i)}) ${value ? 'Đúng' : 'Sai'}`).join(' · '),
        points: Math.round(rawPoints * 100) / 100,
        correctCount,
        statementResults
      });
    });

    const shortUnitPoint = isScaled ? 1 * scale : 0.25;
    shorts.forEach((question, index) => {
      const value = answers[question.id] ?? '';
      const normalized = normalizeShort(value);
      const correct = question.accepted.some(answer => normalizeShort(answer) === normalized);
      const points = correct ? Math.round(shortUnitPoint * 100) / 100 : 0;
      if (correct) shortAnswerScore += shortUnitPoint;
      details.push({
        kind: 'short',
        lesson: question.lesson || null,
        section: 'Phần III',
        number: index + 1,
        question,
        correct,
        userAnswer: value || 'Chưa trả lời',
        correctAnswer: question.answerLabel,
        points
      });
    });

    const total = multipleChoiceScore + trueFalseScore + shortAnswerScore;
    const incorrect = details.filter(detail => !detail.correct);

    const topicCounts = {};
    const lessonCounts = {};
    incorrect.forEach(detail => {
      const topic = detail.question.topic || 'Kiến thức tổng hợp';
      topicCounts[topic] = (topicCounts[topic] || 0) + 1;
      if (detail.lesson) {
        lessonCounts[detail.lesson] = (lessonCounts[detail.lesson] || 0) + 1;
      }
    });

    const weakTopics = Object.entries(topicCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([topic, count]) => ({ topic, count }));

    const weakLessons = Object.entries(lessonCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([lesson, count]) => ({
        lesson: Number(lesson),
        title: lessonTitle(lesson),
        count
      }));

    return {
      total: Math.round(total * 100) / 100,
      sections: {
        multipleChoice: Math.round(multipleChoiceScore * 100) / 100,
        trueFalse: Math.round(trueFalseScore * 100) / 100,
        shortAnswer: Math.round(shortAnswerScore * 100) / 100
      },
      scoringMode,
      correctCount: details.filter(detail => detail.correct).length,
      details,
      incorrect,
      weakTopics,
      weakLessons,
      answeredCount: details.filter(detail => detail.userAnswer !== 'Chưa trả lời' && !detail.userAnswer.includes('—')).length
    };
  }

  window.ExamGrading = { grade };
})();
