/* Hướng dẫn từng bước (tour), hộp thoại nhập tên học sinh và hộp thoại ủng hộ (donate). */
(function () {
  const ONBOARDED_KEY = 'hoa11-onboarded-v1';
  const DONATE_HIDE_KEY = 'hoa11-donate-hide-until';

  const TOUR_STEPS = [
    {
      icon: '🧪',
      title: 'Chào mừng đến với Trạm Hóa 11',
      body: 'Trang luyện thi Hóa học 11 học kì I (bộ Kết nối tri thức), bám sát 6 bài trọng tâm: Bài 7, 8, 10, 11, 12 và 13. Bạn có thể xem hướng dẫn nhanh trong 30 giây hoặc bấm "Bỏ qua" nếu đã quen dùng.'
    },
    {
      icon: '👤',
      title: 'Nhập tên để lưu thành tích & báo cáo',
      body: 'Trước khi làm bài lần đầu, hãy nhập tên (và lớp nếu muốn) để hệ thống lưu điểm, tích XP, huy hiệu và gửi kết quả về Telegram cho thầy/cô.',
      actionLabel: 'Nhập tên ngay'
    },
    {
      icon: '📚',
      title: '9 bộ đề chuẩn & Đề chống lặp',
      body: 'Trang chủ có sẵn 9 đề chuẩn 18–4–6 (50 phút, thang 10) với tùy chọn xáo đáp án A/B/C/D. Mục "Đề luyện mới" tự động ưu tiên các câu bạn chưa gặp.'
    },
    {
      icon: '🏁',
      title: 'Phòng thi đấu lớp & Thử thách hằng ngày',
      body: 'Nhập mã phòng thi do thầy/cô cung cấp (hoặc bấm Thử thách hằng ngày) để cả lớp làm cùng một bộ đề giống hệt nhau. Kết quả và số lần rời tab sẽ được ghi nhận trong báo cáo.'
    },
    {
      icon: '☆',
      title: 'Công cụ hỗ trợ trong khi làm bài',
      body: 'Bạn có thể bấm "☆ Đánh dấu" ở những câu phân vân, lọc nhanh câu chưa làm ở thanh bên. Mọi đáp án tự lưu liên tục, bấm "Lưu và thoát" nếu cần tạm nghỉ.'
    },
    {
      icon: '🛠️',
      title: 'Sửa lỗi & Luyện nhanh 10 câu',
      body: 'Sau khi nộp bài, bấm "Ôn lại Bài X" ở câu sai để nhảy thẳng về đúng bài lý thuyết. Câu sai tự vào Sổ lỗi để ôn lại; ngoài ra còn có chế độ "Luyện nhanh 10 câu" chấm từng câu ngay lập tức.'
    },
    {
      icon: '⚖️',
      title: 'Sổ tay, Flashcard & Máy tính phân tử khối',
      body: 'Vào "Tổng hợp kiến thức" để lật thẻ Flashcard ghi nhớ, vào "Cách học" để dùng Máy tính phân tử khối M, và theo dõi XP, chuỗi ngày, huy hiệu ở tab "Thành tích".'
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
          const classInput = form.querySelector('#profile-class-input');
          const errorEl = form.querySelector('#profile-form-error');
          const name = String(nameInput.value || '').trim();
          if (name.length < 2) {
            errorEl.hidden = false;
            nameInput.focus();
            return;
          }
          errorEl.hidden = true;
          window.Profile.save({ name, className: String(classInput.value || '').trim() });
          closeModal(profileModal);
          const cb = profileCallback;
          profileCallback = null;
          document.dispatchEvent(new CustomEvent('hoa11:profile-updated'));
          if (typeof cb === 'function') cb();
          else if (window.ExamUI) window.ExamUI.showToast(`Đã lưu hồ sơ: ${name}`);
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
    const p = window.Profile ? window.Profile.get() : { name: '', className: '' };
    const nameInput = modal.querySelector('#profile-name-input');
    const classInput = modal.querySelector('#profile-class-input');
    const errorEl = modal.querySelector('#profile-form-error');
    if (nameInput) nameInput.value = p.name || '';
    if (classInput) classInput.value = p.className || '';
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
