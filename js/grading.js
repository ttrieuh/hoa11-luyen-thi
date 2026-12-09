/* Chấm điểm theo đúng ba phần của cấu trúc đề. */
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

  function grade(exam, answers) {
    const details = [];
    let multipleChoiceScore = 0;
    let trueFalseScore = 0;
    let shortAnswerScore = 0;

    const isLessonExam = exam.scoringMode === 'lesson';
    const multipleChoicePoint = isLessonExam ? 10 / Math.max(exam.multipleChoice.length, 1) : 0.25;

    exam.multipleChoice.forEach((question, index) => {
      const selected = answers[question.id];
      const correct = Number(selected) === question.answer;
      if (correct) multipleChoiceScore += multipleChoicePoint;
      details.push({
        section: isLessonExam ? `Bài ${question.lesson}` : 'Phần I', number: index + 1, question, correct,
        userAnswer: selected === undefined ? 'Chưa trả lời' : `${String.fromCharCode(65 + Number(selected))}. ${question.options[Number(selected)]}`,
        correctAnswer: `${String.fromCharCode(65 + question.answer)}. ${question.options[question.answer]}`,
        points: correct ? multipleChoicePoint : 0
      });
    });

    exam.trueFalse.forEach((question, index) => {
      const selected = answers[question.id] || {};
      let correctCount = 0;
      const statementResults = question.statements.map((statement, statementIndex) => {
        const value = selected[statementIndex];
        const correct = value === question.answers[statementIndex];
        if (correct) correctCount += 1;
        return { statement, value, correct, expected: question.answers[statementIndex], explanation: question.explanations[statementIndex] };
      });
      const points = trueFalsePoints(correctCount);
      trueFalseScore += points;
      details.push({
        section: 'Phần II', number: index + 1, question,
        correct: correctCount === 4,
        userAnswer: statementResults.map((item, i) => `${String.fromCharCode(97 + i)}) ${item.value === undefined ? '—' : item.value ? 'Đúng' : 'Sai'}`).join(' · '),
        correctAnswer: question.answers.map((value, i) => `${String.fromCharCode(97 + i)}) ${value ? 'Đúng' : 'Sai'}`).join(' · '),
        points, correctCount, statementResults
      });
    });

    exam.shortAnswer.forEach((question, index) => {
      const value = answers[question.id] ?? '';
      const normalized = normalizeShort(value);
      const correct = question.accepted.some(answer => normalizeShort(answer) === normalized);
      if (correct) shortAnswerScore += 0.25;
      details.push({
        section: 'Phần III', number: index + 1, question, correct,
        userAnswer: value || 'Chưa trả lời', correctAnswer: question.answerLabel,
        points: correct ? 0.25 : 0
      });
    });

    const total = multipleChoiceScore + trueFalseScore + shortAnswerScore;
    const incorrect = details.filter(detail => !detail.correct);
    const topicCounts = {};
    incorrect.forEach(detail => {
      const topic = detail.question.topic || 'Kiến thức tổng hợp';
      topicCounts[topic] = (topicCounts[topic] || 0) + 1;
    });
    const weakTopics = Object.entries(topicCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([topic, count]) => ({ topic, count }));

    return {
      total: Math.round(total * 100) / 100,
      sections: {
        multipleChoice: Math.round(multipleChoiceScore * 100) / 100,
        trueFalse: Math.round(trueFalseScore * 100) / 100,
        shortAnswer: Math.round(shortAnswerScore * 100) / 100
      },
      scoringMode: exam.scoringMode || 'standard',
      correctCount: details.filter(detail => detail.correct).length,
      details,
      incorrect,
      weakTopics,
      answeredCount: details.filter(detail => detail.userAnswer !== 'Chưa trả lời' && !detail.userAnswer.includes('—')).length
    };
  }

  window.ExamGrading = { grade };
})();
