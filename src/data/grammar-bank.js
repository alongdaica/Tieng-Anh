import { U1_GRAMMAR } from './grammar/u1.js';
import { U2_GRAMMAR } from './grammar/u2.js';
import { U3_GRAMMAR } from './grammar/u3.js';
import { U4_GRAMMAR } from './grammar/u4.js';
import { U5_GRAMMAR } from './grammar/u5.js';
import { U6_GRAMMAR } from './grammar/u6.js';
import { U7_GRAMMAR } from './grammar/u7.js';
import { U8_GRAMMAR } from './grammar/u8.js';
import { U9_GRAMMAR } from './grammar/u9.js';
import { U10_GRAMMAR } from './grammar/u10.js';

function normalize(list) {
  return list.map((item) => ({
    q: item.q,
    options: item.o,
    answer: item.a,
    explain: item.e,
  }));
}

export const GRAMMAR_BANK = {
  1: normalize(U1_GRAMMAR),
  2: normalize(U2_GRAMMAR),
  3: normalize(U3_GRAMMAR),
  4: normalize(U4_GRAMMAR),
  5: normalize(U5_GRAMMAR),
  6: normalize(U6_GRAMMAR),
  7: normalize(U7_GRAMMAR),
  8: normalize(U8_GRAMMAR),
  9: normalize(U9_GRAMMAR),
  10: normalize(U10_GRAMMAR),
};
