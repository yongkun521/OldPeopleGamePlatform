import { Suit, Tile, TileValue, FengValue, JianValue } from './types';
import { v4 as uuidv4 } from 'uuid';

export const SUITS: Suit[] = ['wan', 'tong', 'tiao', 'feng', 'jian'];

export const FENG_VALUES: FengValue[] = ['dong', 'nan', 'xi', 'bei'];
export const JIAN_VALUES: JianValue[] = ['zhong', 'fa', 'bai'];

// Generate a full set of 136 tiles (standard without flowers for now)
// Or 144 with flowers? Let's stick to 136 for simplicity first (no flowers/seasons).
export const generateInitialWall = (): Tile[] => {
  const tiles: Tile[] = [];

  // Number suits (1-9) * 4
  const numberSuits: Suit[] = ['wan', 'tong', 'tiao'];
  numberSuits.forEach(suit => {
    for (let val = 1; val <= 9; val++) {
      for (let i = 0; i < 4; i++) {
        tiles.push({
          id: uuidv4(),
          suit,
          value: val as TileValue
        });
      }
    }
  });

  // Feng suits * 4
  FENG_VALUES.forEach(val => {
    for (let i = 0; i < 4; i++) {
      tiles.push({
        id: uuidv4(),
        suit: 'feng',
        value: val
      });
    }
  });

  // Jian suits * 4
  JIAN_VALUES.forEach(val => {
    for (let i = 0; i < 4; i++) {
      tiles.push({
        id: uuidv4(),
        suit: 'jian',
        value: val
      });
    }
  });

  return tiles;
};

// Chinese names for display
export const TILE_NAMES: Record<string, string> = {
  'wan': '万',
  'tong': '筒',
  'tiao': '条',
  'dong': '东',
  'nan': '南',
  'xi': '西',
  'bei': '北',
  'zhong': '中',
  'fa': '发',
  'bai': '白'
};
