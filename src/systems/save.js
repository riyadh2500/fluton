const SAVE_KEY = 'privacy_vault_save';

const DEFAULT_SAVE = {
  version: 1,
  player: { name: 'Agent', level: 1, xp: 0, xpToNext: 500 },
  chapters: { 1:false, 2:false, 3:false, 4:false, 5:false, 6:false },
  chapterProgress: { 1:0, 2:0, 3:0, 4:0, 5:0, 6:0 },
  quizScores: {},
  achievements: [],
  lessonsCompleted: [],
  minigameScores: { fhelab:0, zk:0, mev:0, network:0, transfer:0 },
  settings: { sound: true, music: true, sfx: true },
  stats: { totalXp:0, quizzesTaken:0, correctAnswers:0, totalAnswers:0, playtime:0 },
  lastPlayed: null,
};

export function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return { ...DEFAULT_SAVE, lastPlayed: Date.now() };
    return { ...DEFAULT_SAVE, ...JSON.parse(raw) };
  } catch { return { ...DEFAULT_SAVE }; }
}

export function writeSave(data) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ ...data, lastPlayed: Date.now() }));
    return true;
  } catch { return false; }
}

export function resetSave() {
  localStorage.removeItem(SAVE_KEY);
  return { ...DEFAULT_SAVE };
}

export function exportSave() {
  const data = localStorage.getItem(SAVE_KEY);
  if (!data) return;
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'privacy_vault_save.json'; a.click();
  URL.revokeObjectURL(url);
}

export function importSave(jsonString) {
  try {
    const parsed = JSON.parse(jsonString);
    localStorage.setItem(SAVE_KEY, JSON.stringify(parsed));
    return true;
  } catch { return false; }
}

export function addXP(save, amount) {
  const s = { ...save };
  s.player = { ...s.player };
  s.stats  = { ...s.stats };
  s.player.xp     += amount;
  s.stats.totalXp += amount;
  // Level up check
  while (s.player.xp >= s.player.xpToNext) {
    s.player.xp      -= s.player.xpToNext;
    s.player.level   += 1;
    s.player.xpToNext = Math.floor(s.player.xpToNext * 1.5);
  }
  return s;
}

export function unlockAchievement(save, id) {
  if (save.achievements.includes(id)) return save;
  return { ...save, achievements: [...save.achievements, id] };
}

export function completeChapter(save, chId) {
  return { ...save, chapters: { ...save.chapters, [chId]: true } };
}

export function saveQuizScore(save, category, score, total) {
  const prev = save.quizScores[category] || { best:0, attempts:0 };
  return {
    ...save,
    quizScores: {
      ...save.quizScores,
      [category]: { best: Math.max(prev.best, score), attempts: prev.attempts+1, lastScore: score, lastTotal: total },
    },
    stats: {
      ...save.stats,
      quizzesTaken:   save.stats.quizzesTaken + 1,
      correctAnswers: save.stats.correctAnswers + score,
      totalAnswers:   save.stats.totalAnswers + total,
    },
  };
}

export function getLevelTitle(level) {
  if (level >= 20) return 'Fluton Master';
  if (level >= 15) return 'Privacy Expert';
  if (level >= 10) return 'ZK Researcher';
  if (level >= 7)  return 'FHE Explorer';
  if (level >= 5)  return 'Shield Agent';
  if (level >= 3)  return 'Privacy Seeker';
  return 'Chain Observer';
}
