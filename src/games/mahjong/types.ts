export type Suit = 'wan' | 'tong' | 'tiao' | 'feng' | 'jian';

export type TileValue = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
export type FengValue = 'dong' | 'nan' | 'xi' | 'bei';
export type JianValue = 'zhong' | 'fa' | 'bai';

export interface Tile {
  id: string; // unique identifier for each physical tile
  suit: Suit;
  value: TileValue | FengValue | JianValue;
  // For UI state
  isSelected?: boolean;
  isJustDrawn?: boolean; // 新摸的牌，稍微分开显示
}

export type PlayerPosition = 'bottom' | 'right' | 'top' | 'left';

export interface Player {
  position: PlayerPosition;
  hand: Tile[];
  discards: Tile[];
  melds: Tile[][]; // 吃碰杠
  isTurn: boolean;
  isAi: boolean;
  score: number;
}

export type GamePhase = 'dealing' | 'playing' | 'gameover';

export interface GameState {
  phase: GamePhase;
  players: Record<PlayerPosition, Player>;
  wall: Tile[]; // 剩余牌墙
  currentTurn: PlayerPosition;
  lastDiscard: Tile | null;
  winner: PlayerPosition | null;
  // 临时状态，比如等待玩家操作（吃碰杠胡）
  pendingAction: boolean;
}
