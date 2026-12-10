/* Hướng dẫn từng bước (tour), hộp thoại nhập tên học sinh và hộp thoại ủng hộ (donate). */
(function () {
  const ONBOARDED_KEY = 'hoa11-onboarded-v1';
  const DONATE_HIDE_KEY = 'hoa11-donate-hide-until';

  const TOUR_STEPS = [
    {
      icon: '🧪',
      title: 'Chào mừng bạn đến với Trạm Hóa 11A10',
      body: 'Góc luyện Hóa học 11 học kì I (bộ Kết nối tri thức) dành riêng cho 11A10, bám sát 6 bài trọng tâm: Bài 7, 8, 10, 11, 12 và 13. Lướt nhanh 30 giây hoặc bấm "Bỏ qua" nếu bạn đã rành rồi nha!'
    },
    {
      icon: '👤',
      title: 'Nhập tên để đua top 11A10',
      body: 'Trước khi làm bài lần đầu, nhập tên của bạn để hệ thống lưu thành tích, tích XP, mở khóa huy hiệu và gửi điểm lên bảng đua top Telegram của lớp mình.',
      actionLabel: 'Nhập tên ngay'
    },
    {
      icon: '📚',
      title: '9 bộ đề chuẩn & Đề chống lặp',
      body: 'Có sẵn 9 đề chuẩn 18–4–6 (50 phút, thang 10) tự xáo đáp án A/B/C/D. Mục "Đề luyện mới" còn tự ưu tiên những câu bạn chưa làm để khỏi bị quen mắt.'
    },
    {
      icon: '🏁',
      title: 'Phòng thi đấu 11A10 & Thử thách hằng ngày',
      body: 'Nhập mã phòng chung (VD: 11A10-TUAN1) hoặc chơi Thử thách hằng ngày để cả lớp làm cùng một bộ đề giống hệt nhau. Kết quả và số lần rời tab sẽ được ghi lại để đua top công bằng.'
    },
    {
      icon: '☆',
      title: 'Mẹo nhỏ trong lúc làm bài',
      body: 'Câu nào phân vân thì bấm "☆ Đánh dấu", rồi lọc câu chưa làm ở thanh bên cho đỡ sót. Bài làm tự lưu liên tục, bận việc cứ bấm "Lưu và thoát" nhé.'
    },
    {
      icon: '🛠️',
      title: 'Sửa lỗi nhanh & Luyện nhanh 10 câu',
      body: 'Nộp bài xong bấm "Ôn lại Bài X" ở câu sai để nhảy thẳng về đúng bài lý thuyết. Câu sai tự vào Sổ lỗi để ôn lại; thích gọn lẹ thì chọn "Luyện nhanh 10 câu" chấm ngay từng câu.'
    },
    {
      icon: '⚖️',
      title: 'Sổ tay, Flashcard & Máy tính phân tử khối',
      body: 'Vào "Tổng hợp kiến thức" lật Flashcard, vào "Cách học" bấm Máy tính phân tử khối M siêu nhanh, và xem XP, chuỗi ngày, huy hiệu ở tab "Thành tích".'
    }
  ];

  let tourIndex = 0;
  let profileCallback = null;
  let wired = false;

  function activeModal() {
    return document.querySelector('.modal:not([hidden])');
  }

  function syncBodyScroll() {
    document.body.classList.toggle('modal-open', Boolean(activeModal()));
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.hidden = true;
    syncBodyScroll();
  }

  function openModal(modal, focusSelector) {
    if (!modal) return;
    document.querySelectorAll('.modal').forEach(el => {
      if (el !== modal) el.hidden = true;
    });
    modal.hidden = false;
    syncBodyScroll();
    const target = focusSelector ? modal.querySelector(focusSelector) : modal.querySelector('button, input');
    if (target) setTimeout(() => target.focus(), 20);
  }

  function renderTourStep() {
    const modal = document.querySelector('#tour-modal');
    if (!modal) return;
    const step = TOUR_STEPS[tourIndex];
    const total = TOUR_STEPS.length;
    modal.querySelector('#tour-step-icon').textContent = step.icon;
    modal.querySelector('#tour-title').textContent = step.title;
    modal.querySelector('#tour-step-body').textContent = step.body;
    modal.querySelector('#tour-step-count').textContent = `Bước ${tourIndex + 1}/${total}`;

    const dots = TOUR_STEPS.map((_, idx) => `<span class="${idx === tourIndex ? 'is-active' : ''}"></span>`).join('');
    modal.querySelector('#tour-dots').innerHTML = dots;

    const actionBtn = modal.querySelector('#tour-inline-action');
    if (step.actionLabel) {
      actionBtn.textContent = step.actionLabel;
      actionBtn.hidden = false;
    } else {
      actionBtn.hidden = true;
    }

    const prevBtn = modal.querySelector('[data-tour-prev]');
    const nextBtn = modal.querySelector('[data-tour-next]');
    prevBtn.disabled = tourIndex === 0;
    nextBtn.textContent = tourIndex === total - 1 ? 'Bắt đầu học' : 'Tiếp →';
  }

  function finishTour() {
    try { localStorage.setItem(ONBOARDED_KEY, '1'); } catch (error) { /* ignore */ }
    closeModal(document.querySelector('#tour-modal'));
  }

  function wireEvents() {
    if (wired) return;
    wired = true;

    const tourModal = document.querySelector('#tour-modal');
    const profileModal = document.querySelector('#profile-modal');
    const donateModal = document.querySelector('#donate-modal');

    if (tourModal) {
      tourModal.addEventListener('click', event => {
        if (event.target === tourModal || event.target.closest('[data-tour-skip]')) {
          finishTour();
          return;
        }
        if (event.target.closest('[data-tour-prev]')) {
          if (tourIndex > 0) {
            tourIndex -= 1;
            renderTourStep();
          }
          return;
        }
        if (event.target.closest('[data-tour-next]')) {
          if (tourIndex < TOUR_STEPS.length - 1) {
            tourIndex += 1;
            renderTourStep();
          } else {
            finishTour();
          }
          return;
        }
        if (event.target.closest('#tour-inline-action')) {
          finishTour();
          openProfile();
        }
      });
    }

    if (profileModal) {
      const form = profileModal.querySelector('#profile-form');
      profileModal.addEventListener('click', event => {
        if (event.target === profileModal || event.target.closest('[data-profile-later]')) {
          profileCallback = null;
          closeModal(profileModal);
        }
      });
      if (form) {
        form.addEventListener('submit', event => {
          event.preventDefault();
          const nameInput = form.querySelector('#profile-name-input');
          const errorEl = form.querySelector('#profile-form-error');
          const name = String(nameInput.value || '').trim();
          if (name.length < 2) {
            errorEl.hidden = false;
            nameInput.focus();
            return;
          }
          errorEl.hidden = true;
          window.Profile.save({ name, className: '11A10' });
          closeModal(profileModal);
          const cb = profileCallback;
          profileCallback = null;
          document.dispatchEvent(new CustomEvent('hoa11:profile-updated'));
          if (typeof cb === 'function') cb();
          else if (window.ExamUI) window.ExamUI.showToast(`Đã lưu tên: ${name}`);
        });
      }
    }

    if (donateModal) {
      donateModal.addEventListener('click', event => {
        if (event.target === donateModal || event.target.closest('[data-donate-close]')) {
          closeModal(donateModal);
          return;
        }
        if (event.target.closest('[data-donate-hide-24h]')) {
          try {
            localStorage.setItem(DONATE_HIDE_KEY, String(Date.now() + 86400000));
          } catch (error) { /* ignore */ }
          closeModal(donateModal);
          if (window.ExamUI) window.ExamUI.showToast('Đã ẩn bảng ủng hộ trong 24 giờ.');
        }
      });
    }

    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      const modal = activeModal();
      if (!modal) return;
      if (modal.id === 'tour-modal') finishTour();
      else if (modal.id === 'profile-modal') {
        profileCallback = null;
        closeModal(modal);
      } else {
        closeModal(modal);
      }
    });
  }

  function startTour() {
    wireEvents();
    tourIndex = 0;
    renderTourStep();
    openModal(document.querySelector('#tour-modal'), '[data-tour-next]');
  }

  function openProfile(onSaved) {
    wireEvents();
    profileCallback = typeof onSaved === 'function' ? onSaved : null;
    const modal = document.querySelector('#profile-modal');
    if (!modal) return;
    const p = window.Profile ? window.Profile.get() : { name: '', className: '11A10' };
    const nameInput = modal.querySelector('#profile-name-input');
    const errorEl = modal.querySelector('#profile-form-error');
    if (nameInput) nameInput.value = p.name || '';
    if (errorEl) errorEl.hidden = true;
    openModal(modal, '#profile-name-input');
  }

  function openDonate() {
    wireEvents();
    openModal(document.querySelector('#donate-modal'), '[data-donate-close]');
  }

  function maybeShowOnLoad() {
    wireEvents();
    let onboarded = false;
    try { onboarded = localStorage.getItem(ONBOARDED_KEY) === '1'; } catch (error) { onboarded = false; }
    if (!onboarded) {
      startTour();
      return;
    }
    let hideUntil = 0;
    try { hideUntil = Number(localStorage.getItem(DONATE_HIDE_KEY) || 0); } catch (error) { hideUntil = 0; }
    if (Date.now() > hideUntil) {
      setTimeout(() => {
        const examHidden = document.querySelector('#exam-view')?.hidden !== false;
        const quizHidden = document.querySelector('#quiz-view')?.hidden !== false;
        if (examHidden && quizHidden && !activeModal()) {
          openDonate();
        }
      }, 1200);
    }
  }

  window.Onboarding = { startTour, openProfile, openDonate, maybeShowOnLoad };
})();
