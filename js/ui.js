/* Dựng giao diện đề, nhận đáp án và hiển thị báo cáo sau chấm. */
(function () {
  const letters = ['A', 'B', 'C', 'D'];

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

  function questionImage(question) {
    if (!question.image) return '';
    return `<figure class="question-image"><img src="${escapeHtml(question.image)}" alt="Hình minh họa cho câu hỏi" loading="lazy"></figure>`;
  }

  function renderMultipleChoice(question, index, saved) {
    const options = question.options.map((option, optionIndex) => {
      const checked = Number(saved) === optionIndex ? ' checked' : '';
      return `<label class="option"><input type="radio" name="${question.id}" value="${optionIndex}"${checked}><span class="option__letter">${letters[optionIndex]}</span><span>${escapeHtml(option)}</span></label>`;
    }).join('');
    const lessonLabel = question.lesson ? ` · Bài ${question.lesson}` : '';
    return `<fieldset class="question" id="${question.id}" data-question-id="${question.id}" data-kind="mcq"${question.lesson ? ` data-lesson="${question.lesson}"` : ''}><legend><span>Câu ${index + 1}${lessonLabel}</span>${escapeHtml(question.text)}</legend>${questionImage(question)}<div class="options">${options}</div></fieldset>`;
  }

  function renderTrueFalse(question, index, saved = {}) {
    const statements = question.statements.map((statement, statementIndex) => {
      const value = saved[statementIndex];
      return `<div class="tf-row"><p><strong>${String.fromCharCode(97 + statementIndex)})</strong> ${escapeHtml(statement)}</p><div class="tf-control" role="group" aria-label="Ý ${String.fromCharCode(97 + statementIndex)}"><label><input type="radio" name="${question.id}-${statementIndex}" value="true"${value === true ? ' checked' : ''}><span>Đúng</span></label><label><input type="radio" name="${question.id}-${statementIndex}" value="false"${value === false ? ' checked' : ''}><span>Sai</span></label></div></div>`;
    }).join('');
    return `<fieldset class="question question--tf" id="${question.id}" data-question-id="${question.id}" data-kind="tf"><legend><span>Câu ${index + 1}</span>${escapeHtml(question.text)}</legend>${questionImage(question)}<div class="tf-list">${statements}</div></fieldset>`;
  }

  function renderShort(question, index, saved) {
    return `<fieldset class="question question--short" id="${question.id}" data-question-id="${question.id}" data-kind="short"><legend><span>Câu ${index + 1}</span>${escapeHtml(question.text)}</legend>${questionImage(question)}<label class="short-input"><span>Đáp án</span><input type="text" name="${question.id}" value="${escapeHtml(saved || '')}" autocomplete="off" inputmode="decimal" placeholder="Nhập kết quả"></label></fieldset>`;
  }

  function sectionHeader(part, title, points, note) {
    return `<header class="section-heading"><div><p>${part}</p><h2>${title}</h2></div><strong>${points}</strong><span>${note}</span></header>`;
  }

  function totalQuestionCount(exam) {
    return exam.multipleChoice.length + exam.trueFalse.length + exam.shortAnswer.length;
  }

  function renderExam(exam, answers = {}) {
    document.querySelector('#exam-code').textContent = `Mã đề ${exam.code}`;
    document.querySelector('#exam-title').textContent = normalizeText(exam.title);
    document.querySelector('#exam-subtitle').textContent = normalizeText(exam.subtitle);
    document.querySelector('#exam-atoms').textContent = normalizeText(`Cho biết nguyên tử khối: ${exam.atoms}`);
    document.querySelector('#active-exam-label').textContent = normalizeText(`${exam.title} · Mã ${exam.code}`);
    document.querySelector('#exam-duration').textContent = `${exam.durationMinutes} phút`;
    document.querySelector('#exam-question-count').textContent = `${totalQuestionCount(exam)} câu`;

    const html = exam.scoringMode === 'lesson'
      ? `<section class="paper-section">${sectionHeader('BÀI ĐÃ CHỌN', 'Trắc nghiệm theo phạm vi', '10 điểm', `${exam.multipleChoice.length} câu · Điểm được quy đổi về thang 10`)}${exam.multipleChoice.map((question, index) => renderMultipleChoice(question, index, answers[question.id])).join('')}</section>`
      : [
          `<section class="paper-section">${sectionHeader('PHẦN I', 'Trắc nghiệm nhiều phương án', '4,5 điểm', '18 câu · Mỗi câu đúng 0,25 điểm')}${exam.multipleChoice.map((question, index) => renderMultipleChoice(question, index, answers[question.id])).join('')}</section>`,
          `<section class="paper-section">${sectionHeader('PHẦN II', 'Trắc nghiệm đúng – sai', '4,0 điểm', '4 câu · Chấm theo số ý đúng trong từng câu')}${exam.trueFalse.map((question, index) => renderTrueFalse(question, index, answers[question.id])).join('')}</section>`,
          `<section class="paper-section">${sectionHeader('PHẦN III', 'Trả lời ngắn', '1,5 điểm', '6 câu · Mỗi câu đúng 0,25 điểm')}${exam.shortAnswer.map((question, index) => renderShort(question, index, answers[question.id])).join('')}</section>`
        ].join('');
    document.querySelector('#question-sections').innerHTML = html;
    renderNavigation(exam);
  }

  function renderNavigation(exam) {
    const groups = exam.scoringMode === 'lesson'
      ? [['Kiểm tra', exam.multipleChoice]]
      : [['I', exam.multipleChoice], ['II', exam.trueFalse], ['III', exam.shortAnswer]];
    document.querySelector('#question-nav').innerHTML = groups.filter(([, questions]) => questions.length).map(([label, questions]) => `<div><span>${label === 'Kiểm tra' ? label : `Phần ${label}`}</span><div>${questions.map((question, index) => `<a href="#${question.id}" data-nav-id="${question.id}" aria-label="${label === 'Kiểm tra' ? 'Câu' : `Phần ${label}, câu`} ${index + 1}">${index + 1}</a>`).join('')}</div></div>`).join('');
  }

  function collectAnswers(exam, form) {
    const answers = {};
    exam.multipleChoice.forEach(question => {
      const checked = form.querySelector(`input[name="${question.id}"]:checked`);
      if (checked) answers[question.id] = Number(checked.value);
    });
    exam.trueFalse.forEach(question => {
      const values = {};
      question.statements.forEach((_, index) => {
        const checked = form.querySelector(`input[name="${question.id}-${index}"]:checked`);
        if (checked) values[index] = checked.value === 'true';
      });
      if (Object.keys(values).length) answers[question.id] = values;
    });
    exam.shortAnswer.forEach(question => {
      const value = form.querySelector(`input[name="${question.id}"]`)?.value.trim();
      if (value) answers[question.id] = value;
    });
    return answers;
  }

  function completedCount(exam, answers) {
    let count = 0;
    exam.multipleChoice.forEach(question => { if (answers[question.id] !== undefined) count += 1; });
    exam.trueFalse.forEach(question => { if (Object.keys(answers[question.id] || {}).length === 4) count += 1; });
    exam.shortAnswer.forEach(question => { if (String(answers[question.id] || '').trim()) count += 1; });
    return count;
  }

  function updateProgress(exam, answers) {
    const completed = completedCount(exam, answers);
    const total = totalQuestionCount(exam);
    document.querySelector('#progress-count').textContent = `${completed}/${total}`;
    document.querySelector('#progress-bar').style.width = `${completed / total * 100}%`;
    document.querySelector('#submit-note').textContent = completed === total ? `Bạn đã trả lời đủ ${total} câu.` : `Còn ${total - completed} câu chưa hoàn tất.`;
    document.querySelectorAll('[data-nav-id]').forEach(link => {
      const question = [...exam.multipleChoice, ...exam.trueFalse, ...exam.shortAnswer].find(item => item.id === link.dataset.navId);
      let done = answers[question.id] !== undefined;
      if (exam.trueFalse.includes(question)) done = Object.keys(answers[question.id] || {}).length === 4;
      link.classList.toggle('is-done', done);
    });
  }

  function scoreMessage(score) {
    if (score >= 9) return 'Nền kiến thức rất chắc. Hãy rà lại vài điểm nhỏ để giữ độ chính xác.';
    if (score >= 7) return 'Bạn đang đi đúng hướng. Ôn trúng các chủ đề bên dưới sẽ tăng điểm nhanh.';
    if (score >= 5) return 'Đã có nền tảng, nhưng còn vài mảng kiến thức cần nối lại có hệ thống.';
    return 'Nên học lại theo nhóm chủ đề, sau đó làm đề mới để kiểm tra ngay.';
  }

  function detailCard(detail) {
    let body = `<div class="answer-compare"><p><span>Bạn chọn</span>${escapeHtml(detail.userAnswer)}</p><p><span>Đáp án</span>${escapeHtml(detail.correctAnswer)}</p></div>`;
    if (detail.statementResults) {
      body += `<div class="statement-review">${detail.statementResults.filter(item => !item.correct).map((item, index) => `<p><strong>${String.fromCharCode(97 + detail.statementResults.indexOf(item))}) ${item.expected ? 'Đúng' : 'Sai'}:</strong> ${escapeHtml(item.explanation)}</p>`).join('')}</div>`;
    } else {
      body += `<p class="explanation">${escapeHtml(detail.question.explanation)}</p>`;
    }
    return `<article class="review-item"><header><span>${detail.section} · Câu ${detail.number}</span><strong>${detail.points.toString().replace('.', ',')} điểm</strong></header><h3>${escapeHtml(detail.question.text)}</h3>${body}<p class="topic-tag">Ôn lại: ${escapeHtml(detail.question.topic)}</p></article>`;
  }

  function renderResults(exam, result) {
    const weakTopics = result.weakTopics.length
      ? result.weakTopics.slice(0, 5).map(item => `<li><span>${escapeHtml(item.topic)}</span><strong>${item.count} câu</strong></li>`).join('')
      : '<li><span>Không có chủ đề yếu nổi bật</span><strong>0 câu</strong></li>';
    const review = result.incorrect.length
      ? result.incorrect.map(detailCard).join('')
      : '<div class="perfect"><strong>Trọn vẹn 10 điểm.</strong><p>Bạn không có câu sai trong lượt làm này.</p></div>';

    const isLessonExam = exam.scoringMode === 'lesson';
    const selectedLessonLabel = isLessonExam ? exam.selectedLessons.map(number => `Bài ${number}`).join(', ') : '';
    const actions = isLessonExam
      ? '<button class="button button--primary" type="button" data-result-action="retry">Làm lại bài này</button><button class="button button--dark" type="button" data-result-action="new-selected">Tạo đề khác cùng phạm vi</button><button class="button button--quiet" type="button" data-result-action="home">Chọn bài khác</button>'
      : '<button class="button button--primary" type="button" data-result-action="retry">Làm lại đề này</button><button class="button button--dark" type="button" data-result-action="new">Tạo đề mới</button><button class="button button--quiet" type="button" data-result-action="home">Chọn đề khác</button>';
    const breakdown = isLessonExam
      ? `<div><span>Đúng</span><strong>${result.correctCount} / ${totalQuestionCount(exam)} câu</strong></div><div><span>Sai hoặc bỏ trống</span><strong>${result.incorrect.length} câu</strong></div><div><span>Phạm vi</span><strong>${escapeHtml(selectedLessonLabel)}</strong></div><div><span>Câu cần xem lại</span><strong>${result.incorrect.length}</strong></div>`
      : `<div><span>Phần I</span><strong>${result.sections.multipleChoice.toFixed(2).replace('.', ',')} / 4,5</strong></div><div><span>Phần II</span><strong>${result.sections.trueFalse.toFixed(2).replace('.', ',')} / 4,0</strong></div><div><span>Phần III</span><strong>${result.sections.shortAnswer.toFixed(2).replace('.', ',')} / 1,5</strong></div><div><span>Câu cần xem lại</span><strong>${result.incorrect.length}</strong></div>`;

    document.querySelector('#result-content').innerHTML = `
      <header class="result-hero">
        <div><p class="eyebrow">Kết quả · ${escapeHtml(exam.title)}</p><h1 id="result-title">${result.total.toFixed(2).replace('.', ',')}<span>/10</span></h1><p>${scoreMessage(result.total)}</p></div>
        <div class="result-actions">${actions}</div>
      </header>
      <section class="score-breakdown" aria-label="Điểm theo phần">
        ${breakdown}
      </section>
      <div class="result-grid">
        <aside class="weak-topics"><p class="eyebrow">Nên học kĩ</p><h2>Chủ đề mất điểm</h2><ul>${weakTopics}</ul><p>Ưu tiên chủ đề có số câu sai cao nhất, xem lại lời giải rồi tạo một đề luyện mới.</p></aside>
        <section class="review-list" aria-labelledby="review-title"><div class="review-heading"><p class="eyebrow">Soi từng lỗi</p><h2 id="review-title">${result.incorrect.length ? 'Các câu làm sai hoặc bỏ trống' : 'Bài làm hoàn hảo'}</h2></div>${review}</section>
      </div>`;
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
    const concepts = lesson.concepts.map(item => `<div><dt>${escapeHtml(item.term)}</dt><dd>${escapeHtml(item.definition)}</dd></div>`).join('');
    const theory = lesson.theory.map(section => `<section><h3>${escapeHtml(section.title)}</h3><ul>${section.points.map(point => `<li>${escapeHtml(point)}</li>`).join('')}</ul></section>`).join('');
    const methods = (lesson.methods || []).length ? `<section class="problem-methods"><h2>Dạng bài và cách làm</h2><div>${lesson.methods.map(method => `<article><p class="eyebrow">${escapeHtml(method.cue)}</p><h3>${escapeHtml(method.title)}</h3><ol>${method.steps.map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ol><p><strong>Kiểm nhanh:</strong> ${escapeHtml(method.check)}</p><p><strong>Bẫy:</strong> ${escapeHtml(method.trap)}</p></article>`).join('')}</div></section>` : '';
    const equations = lesson.equations.length ? `<section class="knowledge-equations"><h2>Phương trình và công thức cần thuộc</h2>${lesson.equations.map(item => `<div><code>${escapeHtml(item.formula)}</code><p>${escapeHtml(item.note)}</p></div>`).join('')}</section>` : '';
    const sources = lesson.sources.map(source => `<a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">${escapeHtml(source.title)}</a>`).join('');
    document.querySelector('#knowledge-article').innerHTML = `
      <header><p class="eyebrow">Bài ${lesson.number} · ${escapeHtml(lesson.kicker)}</p><h2>${escapeHtml(lesson.title)}</h2><p>${escapeHtml(lesson.summary)}</p><button class="button button--primary" type="button" data-test-one-lesson="${lesson.number}">Kiểm tra riêng bài ${lesson.number}</button></header>
      <section class="knowledge-concepts"><h2>Khái niệm trọng tâm</h2><dl>${concepts}</dl></section>
      <div class="knowledge-theory">${theory}</div>
      ${methods}
      ${equations}
      <section class="memory-panel"><div><p class="eyebrow">Mẹo ghi nhớ</p><h2>Nhớ nhanh, tránh học vẹt</h2><ul>${lesson.tips.map(tip => `<li>${escapeHtml(tip)}</li>`).join('')}</ul></div><div><p class="eyebrow">Lỗi thường gặp</p><h2>Chỗ dễ mất điểm</h2><ul>${lesson.pitfalls.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul></div></section>
      <footer class="knowledge-sources"><span>Nguồn đối chiếu</span>${sources}</footer>`;
  }

  function renderStudyGuide() {
    const guide = window.CHEM_STUDY_GUIDE;
    const principles = guide.principles.map(item => `<article><span>${escapeHtml(item.number)}</span><div><h2>${escapeHtml(item.title)}</h2><p>${escapeHtml(item.description)}</p><ul>${item.actions.map(action => `<li>${escapeHtml(action)}</li>`).join('')}</ul></div></article>`).join('');
    const schedule = guide.schedule.map(item => `<div><strong>${escapeHtml(item.day)}</strong><span>${escapeHtml(item.focus)}</span><p>${escapeHtml(item.task)}</p></div>`).join('');
    const checklist = guide.examChecklist.map(item => `<li>${escapeHtml(item)}</li>`).join('');
    const quickWins = guide.quickWins.map(item => `<article><span>Bài ${item.lesson}</span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.method)}</p></article>`).join('');
    document.querySelector('#study-content').innerHTML = `
      <section class="study-principles">${principles}</section>
      <section class="quick-wins"><header><p class="eyebrow">Nhận dạng trong 10 giây</p><h2>Lối vào nhanh cho từng bài</h2></header><div>${quickWins}</div></section>
      <section class="study-schedule"><header><p class="eyebrow">Kế hoạch 7 ngày</p><h2>Ôn xen kẽ, không dồn một mạch</h2></header><div>${schedule}</div></section>
      <section class="exam-checklist"><div><p class="eyebrow">Trước khi nộp</p><h2>Checklist 90 giây cuối</h2></div><ol>${checklist}</ol></section>
      <footer class="knowledge-sources"><span>Nguồn phương pháp học</span>${guide.sources.map(source => `<a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">${escapeHtml(source.title)}</a>`).join('')}</footer>`;
  }

  window.ExamUI = { renderExam, collectAnswers, updateProgress, renderResults, renderKnowledgeLesson, renderStudyGuide, completedCount, totalQuestionCount, normalizeText };
})();
