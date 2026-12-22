// Reward rules: pure, so they can be tested in Node.
// A box's difficulty is how many of its cells started empty (its "gap", 0 to 9).

export const LEVELS = [
  { name: 'Gentle', clues: 44, timers: [300, 600, 0] },
  { name: 'Steady', clues: 36, timers: [300, 600, 0] },
  { name: 'Stern', clues: 29, timers: [300] },
];

// The timer a level actually runs, given the player's preference.
export const timerFor = (level, pref) => {
  const t = LEVELS[level].timers;
  return t.includes(pref) ? pref : t[0];
};

const round5 = (n) => Math.round(n / 5) * 5;

// Seconds given back for finishing a dense box. Zero for boxes that started mostly full.
export const timeBack = (gap, level) => (gap < 6 ? 0 : round5((gap - 4) * 10 * (1 + level * 0.5)));

// What finishing a box earns. Harder boxes earn more often, and earn more.
// Returns a list of { kind: 'time', secs } | { kind: 'tip' } | { kind: 'perk' }.
export function award(gap, level, timed, rnd = Math.random) {
  const out = [];
  const secs = timed ? timeBack(gap, level) : 0;
  if (secs) out.push({ kind: 'time', secs });
  if (rnd() < 0.2 + gap * 0.05) {
    const roll = rnd();
    if (timed && roll < 0.35) out.push({ kind: 'time', secs: 15 });
    else if (roll < 0.7 && gap >= 4) out.push({ kind: 'tip' });
    else out.push({ kind: 'perk' });
  }
  return out;
}
