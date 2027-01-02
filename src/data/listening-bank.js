import { LISTENING_1_5 } from './listening-1-5.js?v=28';
import { LISTENING_6_10 } from './listening-6-10.js?v=28';
import { LISTENING_EXTRA_1_5 } from './listening-extra-1-5.js?v=28';
import { LISTENING_EXTRA_6_10 } from './listening-extra-6-10.js?v=28';

export const LISTENING_BANK = {
  ...LISTENING_1_5,
  ...LISTENING_6_10,
};

export const LISTENING_SETS = {};
for (let id = 1; id <= 10; id++) {
  const base = LISTENING_BANK[id];
  const extras = id <= 5 ? LISTENING_EXTRA_1_5[id] || [] : LISTENING_EXTRA_6_10[id] || [];
  LISTENING_SETS[id] = base ? [base, ...extras] : [...extras];
}
