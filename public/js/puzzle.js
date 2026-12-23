// Pure puzzle logic: no DOM, so it can be tested in Node.
export const R = [...Array(9).keys()],
  ALL = [...Array(81).keys()];
export const bx = (i) => ((i / 27) | 0) * 3 + (((i % 9) / 3) | 0),
  peer = (a, b) => a !== b && (((a / 9) | 0) === ((b / 9) | 0) || a % 9 === b % 9 || bx(a) === bx(b));
export const PEERS = ALL.map((a) => ALL.filter((b) => peer(a, b))),
  cellsOf = (b) => ALL.filter((i) => bx(i) === b);
export const mix = (a) => {
  a = [...a];
  for (let i = a.length; i > 1;) {
    const j = (Math.random() * i--) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
// Number of solutions, stopping at lim.
export function count(v, lim) {
  let best = -1,
    opts = null;
  for (let i = 0; i < 81; i++)
    if (!v[i]) {
      let m = 0;
      for (const p of PEERS[i]) m |= 1 << v[p];
      const o = R.map((x) => x + 1).filter((d) => !((m >> d) & 1));
      if (!o.length) return 0;
      if (!opts || o.length < opts.length) {
        best = i;
        opts = o;
        if (o.length === 1) break;
      }
    }
  if (best < 0) return 1;
  let n = 0;
  for (const d of opts) {
    v[best] = d;
    n += count(v, lim - n);
    v[best] = 0;
    if (n >= lim) break;
  }
  return n;
}
export function make(clues, first) {
  const line = () => mix([0, 1, 2]).flatMap((g) => mix([0, 1, 2]).map((x) => g * 3 + x)),
    rs = line(),
    cs = line(),
    ds = mix(R);
  const sol = ALL.map((i) => {
      const r = rs[(i / 9) | 0],
        c = cs[i % 9];
      return ds[(r * 3 + ((r / 3) | 0) + c) % 9] + 1;
    }),
    v = [...sol];
  let left = 81;
  for (const i of mix(ALL)) {
    if (left <= clues) break;
    const k = v[i];
    v[i] = 0;
    if (count([...v], 2) > 1) v[i] = k;
    else left--;
  }
  // No box may start already finished: open one cell in it, and give the clue
  // back elsewhere so the clue count stays exact. Adding a clue never adds a
  // solution, so only the opened cell needs checking.
  for (let b = 0; b < 9; b++) {
    const own = cellsOf(b);
    if (own.some((i) => !v[i])) continue;
    swap: for (const o of mix(own)) {
      for (const g of mix(ALL)) {
        if (v[g] || bx(g) === b) continue;
        if (cellsOf(bx(g)).filter((i) => !v[i]).length < 2) continue;
        v[g] = sol[g];
        v[o] = 0;
        if (count([...v], 2) === 1) break swap;
        v[o] = sol[o];
        v[g] = 0;
      }
    }
  }
  if (first) {
    const b = cellsOf(4);
    b.forEach((i) => (v[i] = sol[i]));
    v[b[2]] = v[b[6]] = 0;
  }
  return { sol, v };
}
