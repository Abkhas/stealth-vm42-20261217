// BANK vs CARRY: the priced decision at every ledger desk.
// BANK is safe money with a bell cost; CARRY doubles it at risk.
export const BANK = { gain: 180, bell: 15 };
export const CARRY = { gain: 360, loss: 'all carried' };

export function bank(s) {
  s.banked += BANK.gain;
  s.carried = 0;
  s.bells += 1;
  for (const w of s.wardens) {
    if (w.suspicion > 0) w.suspicion = Math.min(99, w.suspicion + BANK.bell);
  }
  return s;
}

export function carryOut(s) {
  if (s.carried) s.banked += CARRY.gain;
  s.carried = 0;
  return s;
}

export function caught(s) {
  const lost = s.carried ? CARRY.gain : 0;
  s.carried = 0;
  return lost;
}
