/* Hồ sơ học sinh, XP, cấp bậc, chuỗi ngày học và huy hiệu thành tích. */
(function () {
  const PROFILE_KEY = 'hoa11-profile-v1';
  const THRESHOLDS = [0, 100, 250, 500, 900, 1400, 2000, 2800, 3800, 5000];
  const TITLES = [
    'Tân binh phòng lab',
    'Học trò sulfur',
    'Thợ chưng cất',
    'Kỹ sư tách chiết',
    'Nhà phân tích phổ',
    'Bậc thầy CTPT',
    'Chuyên gia đồng phân',
    'Nhà hóa học trẻ',
    'Giáo sư Hóa 11',
    'Huyền thoại Hóa 11'
  ];

  const BADGES = [
    { id: 'first', icon: '🧪', title: 'Lần đầu nộp bài', desc: 'Hoàn thành lượt làm bài đầu tiên' },
    { id: 'ten', icon: '💯', title: 'Điểm tuyệt đối', desc: 'Đạt trọn vẹn 10,00 điểm trong một lượt' },
    { id: 'eight3', icon: '🌟', title: 'Phong độ ổn định', desc: 'Đạt từ 8,0 điểm trở lên ở ít nhất 3 lượt' },
    { id: 'streak3', icon: '🔥', title: 'Chuỗi 3 ngày', desc: 'Luyện tập liên tiếp 3 ngày' },
    { id: 'streak7', icon: '⚡', title: 'Chuỗi 7 ngày', desc: 'Luyện tập liên tiếp 7 ngày' },
    { id: 'all9', icon: '📚', title: 'Chinh phục 9 đề', desc: 'Hoàn thành đủ cả 9 bộ đề chuẩn (01–09)' },
    { id: 'challenger', icon: '🏁', title: 'Chiến binh phòng thi', desc: 'Tham gia nộp bài một phòng thi đấu lớp' },
    { id: 'daily', icon: '📅', title: 'Chăm chỉ hằng ngày', desc: 'Hoàn thành một Thử thách hằng ngày' },
    { id: 'fixer', icon: '🛠️', title: 'Thợ sửa lỗi', desc: 'Khắc phục từ 5 câu trở lên khỏi Sổ lỗi' },
    { id: 'speed', icon: '⏱️', title: 'Tốc độ ánh sáng', desc: 'Đề 28 câu đạt ≥ 8 điểm dưới 30 phút' }
  ];

  function localDateStr(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function dayDiff(fromStr, toStr) {
    if (!fromStr || !toStr) return null;
    const [fy, fm, fd] = fromStr.split('-').map(Number);
    const [ty, tm, td] = toStr.split('-').map(Number);
    const a = Date.UTC(fy, fm - 1, fd);
    const b = Date.UTC(ty, tm - 1, td);
    return Math.round((b - a) / 86400000);
  }

  function defaultProfile() {
    return {
      name: '',
      className: '11A10',
      xp: 0,
      streak: 0,
      lastActiveDate: '',
      badges: [],
      fixedCount: 0
    };
  }

  function get() {
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      if (!raw) return defaultProfile();
      const merged = { ...defaultProfile(), ...JSON.parse(raw) };
      if (!String(merged.className || '').trim()) merged.className = '11A10';
      return merged;
    } catch (error) {
      return defaultProfile();
    }
  }

  function save(partial) {
    const current = get();
    const next = { ...current, ...partial };
    if (typeof next.name === 'string') next.name = next.name.trim().slice(0, 40);
    if (typeof next.className === 'string') next.className = next.className.trim().slice(0, 12);
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(next));
    } catch (error) {
      /* Bỏ qua nếu bộ nhớ đầy. */
    }
    return next;
  }

  function hasName() {
    return String(get().name || '').trim().length >= 2;
  }

  function levelInfo(xp = 0) {
    const safeXp = Math.max(0, Number(xp) || 0);
    let level = 1;
    for (let i = 0; i < THRESHOLDS.length; i += 1) {
      if (safeXp >= THRESHOLDS[i]) level = i + 1;
    }
    const floor = THRESHOLDS[level - 1];
    const ceil = level < THRESHOLDS.length ? THRESHOLDS[level] : null;
    const current = safeXp - floor;
    const next = ceil !== null ? ceil - floor : 0;
    const progress = ceil !== null ? Math.min(100, Math.round((current / next) * 100)) : 100;
    return {
      level,
      title: TITLES[level - 1] || TITLES[TITLES.length - 1],
      current,
      next,
      progress
    };
  }

  function recordResult(exam, result, meta = {}) {
    const profile = get();
    const oldLevel = levelInfo(profile.xp).level;
    const isCompetitive = exam.kind === 'challenge' || exam.kind === 'daily';
    const xpGained = Math.round((result.total || 0) * 10) + (result.correctCount || 0) + (isCompetitive ? 20 : 0);
    const nextXp = (profile.xp || 0) + xpGained;

    const today = localDateStr();
    const diff = dayDiff(profile.lastActiveDate, today);
    let nextStreak = profile.streak || 0;
    if (diff === 0) nextStreak = Math.max(1, nextStreak);
    else if (diff === 1) nextStreak += 1;
    else nextStreak = 1;

    const nextFixed = (profile.fixedCount || 0) + (Number(meta.removedMistakesCount) || 0);
    const history = (window.ExamState && window.ExamState.getHistory()) || [];
    const totalQuestions = (exam.multipleChoice?.length || 0) + (exam.trueFalse?.length || 0) + (exam.shortAnswer?.length || 0);
    const elapsedSeconds = Number(meta.elapsedSeconds) || 0;

    const earnedSet = new Set(profile.badges || []);
    const newBadges = [];
    const grant = id => {
      if (earnedSet.has(id)) return;
      earnedSet.add(id);
      const badge = BADGES.find(b => b.id === id);
      if (badge) newBadges.push(badge);
    };

    if (history.length >= 1) grant('first');
    if (result.total >= 10) grant('ten');
    if (history.filter(item => Number(item.total) >= 8).length >= 3) grant('eight3');
    if (nextStreak >= 3) grant('streak3');
    if (nextStreak >= 7) grant('streak7');
    const fixedIds = new Set(history.map(item => item.examId));
    const allNineDone = [1, 2, 3, 4, 5, 6, 7, 8, 9].every(n => fixedIds.has(`exam-0${n}`));
    if (allNineDone) grant('all9');
    if (exam.kind === 'challenge') grant('challenger');
    if (exam.kind === 'daily') grant('daily');
    if (nextFixed >= 5) grant('fixer');
    if (totalQuestions >= 28 && result.total >= 8 && elapsedSeconds > 0 && elapsedSeconds < 1800) grant('speed');

    const updated = save({
      xp: nextXp,
      streak: nextStreak,
      lastActiveDate: today,
      badges: [...earnedSet],
      fixedCount: nextFixed
    });

    const nextLevelInfo = levelInfo(nextXp);
    return {
      xpGained,
      levelUp: nextLevelInfo.level > oldLevel,
      levelInfo: nextLevelInfo,
      newBadges,
      profile: updated
    };
  }

  window.Profile = { get, save, hasName, recordResult, levelInfo, BADGES };
})();
