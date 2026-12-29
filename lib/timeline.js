// Builds a minute-by-minute schedule:
// warm-up (edge block) -> repeating intervals -> cool-down (edge block).
export function buildTimeline({ total, edge, intervals }) {
  const T = Math.max(0, Math.round(Number(total) || 0));
  const edgeMin = Math.max(0, Number(edge.minutes) || 0);

  const pattern = intervals
    .map((i) => ({
      minutes: Math.max(0, Number(i.minutes) || 0),
      mode: Number(i.mode),
      speedMin: Number(i.speed),
      speedMax: Number(i.speed),
    }))
    .filter((p) => p.minutes > 0);

  const rows = [];
  let t = 0;

  const push = (minutes, row) => {
    const len = Math.min(minutes, T - t);
    if (len <= 0) return;
    rows.push({ start: t, end: t + len, ...row });
    t += len;
  };

  const edgeRow = {
    mode: Number(edge.mode),
    speedMin: Number(edge.speedMin),
    speedMax: Number(edge.speedMax),
  };

  push(edgeMin, { label: "Warm-up", ...edgeRow });

  const coolStart = Math.max(T - edgeMin, t);
  let i = 0;
  while (t < coolStart && pattern.length) {
    const p = pattern[i % pattern.length];
    push(Math.min(p.minutes, coolStart - t), {
      label: `Interval ${(i % pattern.length) + 1}`,
      mode: p.mode,
      speedMin: p.speedMin,
      speedMax: p.speedMax,
    });
    i++;
  }

  push(T - t, { label: "Cool-down", ...edgeRow });
  return rows;
}

export function summarize(rows) {
  const total = rows.reduce((s, r) => s + (r.end - r.start), 0);
  const weighted = rows.reduce(
    (s, r) => s + (r.end - r.start) * ((r.speedMin + r.speedMax) / 2),
    0
  );
  return {
    total,
    avgSpeed: total ? (weighted / total).toFixed(1) : "0.0",
  };
}
