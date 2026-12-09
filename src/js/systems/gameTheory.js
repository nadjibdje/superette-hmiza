// pay[i][j] = [row player's payoff, column player's payoff]. Pure functions, no DOM.
const cells = (g) => g.pay.flatMap((r, i) => r.map((_, j) => [i, j]));

export function pureNash(g) {
  return cells(g).filter(([i, j]) => {
    const [a, b] = g.pay[i][j];
    return g.pay.every((r) => r[j][0] <= a) && g.pay[i].every((c) => c[1] <= b);
  });
}
export function paretoOptimal(g) {
  const all = cells(g);
  return all.filter(([i, j]) => {
    const a = g.pay[i][j];
    return !all.some(([k, l]) => {
      const b = g.pay[k][l];
      return b[0] >= a[0] && b[1] >= a[1] && (b[0] > a[0] || b[1] > a[1]);
    });
  });
}
export const isZeroSum = (g) => g.pay.flat().every((p) => p[0] + p[1] === 0);
export function saddlePoints(g) {
  return cells(g).filter(([i, j]) => g.pay[i].every((c) => c[0] >= g.pay[i][j][0]) && g.pay.every((r) => r[j][0] <= g.pay[i][j][0]));
}
