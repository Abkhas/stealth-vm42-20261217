// Suspicion: rises in a lantern cone, decays out of sight.
// 70-99 is the near miss; 100 is SEEN, and SEEN is recoverable.
export function rise(distance, lit, sneaking) {
  const base = Math.max(0, 46 - distance * 0.16);
  return base * (lit ? 1.35 : 0.7) * (sneaking ? 0.55 : 1);
}

export function decay(suspicion, dt, masked) {
  return Math.max(0, suspicion - dt * (masked ? 26 : 14));
}

export function stateOf(suspicion) {
  if (suspicion >= 100) return 'SEEN';
  if (suspicion >= 70) return 'NEAR MISS';
  if (suspicion >= 35) return 'SEARCHING';
  return 'ON ROUNDS';
}
