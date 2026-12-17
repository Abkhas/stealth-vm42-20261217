// THE CLOCKWORK CUSTOMS campaign data: 12 rounds, 48 wardens, 8 systems.
const R = [
  ['The Stamp Hall', 'stealth', '1:05.0', 'AMOS BRIN CORA DALE'],
  ['The Brass Gallery', 'stealth', '1:20.0', 'ELSA FENN GITA HOLL'],
  ['The Sealed Vault', 'HEIST', '1:45.0', 'IVAN JUNE KEST LARK'],
  ['The Gear Loft', 'stealth', '1:30.0', 'MIRA NOLL OPAL PELL'],
  ['The Tariff Chapel', 'HEIST', '1:50.0', 'QUIN RHEA SABLE TAMS'],
  ['The Escapement Floor', 'stealth', '1:35.0', 'UMA VELL WREN YARA'],
  ['The Customs Court', 'HEIST', '1:55.0', 'ZENO ALMA BORO CIEL'],
  ['The Pendulum Store', 'stealth', '1:40.0', 'DARA ELON FAYE GORO'],
  ['The Ledger Crypt', 'HEIST', '2:00.0', 'HANA IRIS JORY KIRA'],
  ['The Bell Tower Office', 'stealth', '1:45.0', 'LUNE MILO NARA ODEN'],
  ['The Final Audit', 'HEIST', '2:10.0', 'PIA RUDY SENA TILO'],
  ['The Clockwork Gate', 'HEIST', '2:20.0', 'URS VERA WICK YON'],
];
export const ROUNDS = R.map(([name, kind, par, wardens], i) => ({
  n: i + 1, name, kind, par, wardens: wardens.split(' '),
}));
export const SYSTEMS = [
  'vision cones + WARY recovery',
  'lamp pinch / relight',
  'footfall + clock-bell masking',
  'cork decoy clatter',
  'BANK vs CARRY ledger',
  'priced tools',
  'bell rounds: wardens learn',
  'moving inspection cart + brass eye',
];
export const WARDEN_COUNT = ROUNDS.reduce((a, r) => a + r.wardens.length, 0);
export const BANK_GAIN = 180;
export const CARRY_GAIN = 360;
