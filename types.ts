
export interface TileData {
  id: number;
  level: number;
  isNew?: boolean;
  isMerged?: boolean;
}

export type Grid = (TileData | null)[][];

export type Direction = 'up' | 'down' | 'left' | 'right';

export interface GameCharacter {
  char: string;
  romaji: string;
}

export type CharacterSetType = 'katakana' | 'hiragana';

export interface GameOptions {
  characterSet: CharacterSetType;
  lineIndex: number;
}
