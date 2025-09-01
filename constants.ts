import { GameCharacter } from './types';

export const GRID_SIZE = 4;

// --- KATAKANA ---
const KATAKANA_A_LINE: GameCharacter[] = [ { char: 'ア', romaji: 'a' }, { char: 'イ', romaji: 'i' }, { char: 'ウ', romaji: 'u' }, { char: 'エ', romaji: 'e' }, { char: 'オ', romaji: 'o' }];
const KATAKANA_KA_LINE: GameCharacter[] = [ { char: 'カ', romaji: 'ka' }, { char: 'キ', romaji: 'ki' }, { char: 'ク', romaji: 'ku' }, { char: 'ケ', romaji: 'ke' }, { char: 'コ', romaji: 'ko' }];
const KATAKANA_SA_LINE: GameCharacter[] = [ { char: 'サ', romaji: 'sa' }, { char: 'シ', romaji: 'shi' }, { char: 'ス', romaji: 'su' }, { char: 'セ', romaji: 'se' }, { char: 'ソ', romaji: 'so' }];
const KATAKANA_TA_LINE: GameCharacter[] = [ { char: 'タ', romaji: 'ta' }, { char: 'チ', romaji: 'chi' }, { char: 'ツ', romaji: 'tsu' }, { char: 'テ', romaji: 'te' }, { char: 'ト', romaji: 'to' }];
const KATAKANA_NA_LINE: GameCharacter[] = [ { char: 'ナ', romaji: 'na' }, { char: 'ニ', romaji: 'ni' }, { char: 'ヌ', romaji: 'nu' }, { char: 'ネ', romaji: 'ne' }, { char: 'ノ', romaji: 'no' }];
const KATAKANA_HA_LINE: GameCharacter[] = [ { char: 'ハ', romaji: 'ha' }, { char: 'ヒ', romaji: 'hi' }, { char: 'フ', romaji: 'fu' }, { char: 'ヘ', romaji: 'he' }, { char: 'ホ', romaji: 'ho' }];
const KATAKANA_MA_LINE: GameCharacter[] = [ { char: 'マ', romaji: 'ma' }, { char: 'ミ', romaji: 'mi' }, { char: 'ム', romaji: 'mu' }, { char: 'メ', romaji: 'me' }, { char: 'モ', romaji: 'mo' }];
const KATAKANA_YA_LINE: GameCharacter[] = [ { char: 'ヤ', romaji: 'ya' }, { char: 'ユ', romaji: 'yu' }, { char: 'ヨ', romaji: 'yo' }];
const KATAKANA_RA_LINE: GameCharacter[] = [ { char: 'ラ', romaji: 'ra' }, { char: 'リ', romaji: 'ri' }, { char: 'ル', romaji: 'ru' }, { char: 'レ', romaji: 're' }, { char: 'ロ', romaji: 'ro' }];
const KATAKANA_WA_LINE: GameCharacter[] = [ { char: 'ワ', romaji: 'wa' }, { char: 'ヲ', romaji: 'wo' }];
const KATAKANA_N_LINE: GameCharacter[] = [ { char: 'ン', romaji: 'n' }];

export const KATAKANA_LINES = [
  KATAKANA_A_LINE,
  KATAKANA_KA_LINE,
  KATAKANA_SA_LINE,
  KATAKANA_TA_LINE,
  KATAKANA_NA_LINE,
  KATAKANA_HA_LINE,
  KATAKANA_MA_LINE,
  KATAKANA_YA_LINE,
  KATAKANA_RA_LINE,
  KATAKANA_WA_LINE,
  KATAKANA_N_LINE,
];
const KATAKANA_MAP = KATAKANA_LINES.flat();

// --- HIRAGANA ---
const HIRAGANA_A_LINE: GameCharacter[] = [ { char: 'あ', romaji: 'a' }, { char: 'い', romaji: 'i' }, { char: 'う', romaji: 'u' }, { char: 'え', romaji: 'e' }, { char: 'お', romaji: 'o' }];
const HIRAGANA_KA_LINE: GameCharacter[] = [ { char: 'か', romaji: 'ka' }, { char: 'き', romaji: 'ki' }, { char: 'く', romaji: 'ku' }, { char: 'け', romaji: 'ke' }, { char: 'こ', romaji: 'ko' }];
const HIRAGANA_SA_LINE: GameCharacter[] = [ { char: 'さ', romaji: 'sa' }, { char: 'し', romaji: 'shi' }, { char: 'す', romaji: 'su' }, { char: 'せ', romaji: 'se' }, { char: 'そ', romaji: 'so' }];
const HIRAGANA_TA_LINE: GameCharacter[] = [ { char: 'た', romaji: 'ta' }, { char: 'ち', romaji: 'chi' }, { char: 'つ', romaji: 'tsu' }, { char: 'て', romaji: 'te' }, { char: 'と', romaji: 'to' }];
const HIRAGANA_NA_LINE: GameCharacter[] = [ { char: 'な', romaji: 'na' }, { char: 'に', romaji: 'ni' }, { char: 'ぬ', romaji: 'nu' }, { char: 'ね', romaji: 'ne' }, { char: 'の', romaji: 'no' }];
const HIRAGANA_HA_LINE: GameCharacter[] = [ { char: 'は', romaji: 'ha' }, { char: 'ひ', romaji: 'hi' }, { char: 'ふ', romaji: 'fu' }, { char: 'へ', romaji: 'he' }, { char: 'ほ', romaji: 'ho' }];
const HIRAGANA_MA_LINE: GameCharacter[] = [ { char: 'ま', romaji: 'ma' }, { char: 'み', romaji: 'mi' }, { char: 'む', romaji: 'mu' }, { char: 'め', romaji: 'me' }, { char: 'も', romaji: 'mo' }];
const HIRAGANA_YA_LINE: GameCharacter[] = [ { char: 'や', romaji: 'ya' }, { char: 'ゆ', romaji: 'yu' }, { char: 'よ', romaji: 'yo' }];
const HIRAGANA_RA_LINE: GameCharacter[] = [ { char: 'ら', romaji: 'ra' }, { char: 'り', romaji: 'ri' }, { char: 'る', romaji: 'ru' }, { char: 'れ', romaji: 're' }, { char: 'ろ', romaji: 'ro' }];
const HIRAGANA_WA_LINE: GameCharacter[] = [ { char: 'わ', romaji: 'wa' }, { char: 'を', romaji: 'wo' }];
const HIRAGANA_N_LINE: GameCharacter[] = [ { char: 'ん', romaji: 'n' }];

export const HIRAGANA_LINES = [
  HIRAGANA_A_LINE,
  HIRAGANA_KA_LINE,
  HIRAGANA_SA_LINE,
  HIRAGANA_TA_LINE,
  HIRAGANA_NA_LINE,
  HIRAGANA_HA_LINE,
  HIRAGANA_MA_LINE,
  HIRAGANA_YA_LINE,
  HIRAGANA_RA_LINE,
  HIRAGANA_WA_LINE,
  HIRAGANA_N_LINE,
];
const HIRAGANA_MAP = HIRAGANA_LINES.flat();

export const CHARACTER_SETS = {
  katakana: {
    name: 'Katakana',
    lines: KATAKANA_LINES,
    map: KATAKANA_MAP,
  },
  hiragana: {
    name: 'Hiragana',
    lines: HIRAGANA_LINES,
    map: HIRAGANA_MAP,
  }
};


export const TILE_COLORS = [
  // Base colors repeat for each line
  'bg-slate-200 text-slate-800',      // a
  'bg-stone-300 text-stone-900',      // i
  'bg-orange-300 text-white',         // u
  'bg-amber-400 text-white',          // e
  'bg-yellow-500 text-white',         // o
  'bg-lime-500 text-white',           // ka
  'bg-green-500 text-white',          // ki
  'bg-emerald-500 text-white',        // ku
  'bg-teal-500 text-white',           // ke
  'bg-cyan-500 text-white',           // ko
  'bg-sky-500 text-white',            // sa
  'bg-blue-600 text-white',           // shi
  'bg-indigo-600 text-white',         // su
  'bg-violet-600 text-white',         // se
  'bg-purple-700 text-white',         // so
  'bg-fuchsia-700 text-white',        // ta
  'bg-pink-700 text-white',           // chi
  'bg-rose-700 text-white',           // tsu
  'bg-red-600 text-white',            // te
  'bg-red-700 text-white',            // to
];

export const getTileAppearance = (level: number) => {
  const colorIndex = level % TILE_COLORS.length;
  return TILE_COLORS[colorIndex];
};