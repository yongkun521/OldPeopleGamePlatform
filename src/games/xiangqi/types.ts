export type PieceType = 
  | 'general'  // 将/帅
  | 'advisor'  // 士/仕
  | 'elephant' // 象/相
  | 'horse'    // 马
  | 'chariot'  // 车
  | 'cannon'   // 炮
  | 'soldier'; // 卒/兵

export type PieceColor = 'red' | 'black';

export interface Piece {
  type: PieceType;
  color: PieceColor;
  id: string; // unique id for React keys
}

export interface Position {
  x: number; // 0-8 (9 columns)
  y: number; // 0-9 (10 rows)
}

export type BoardState = (Piece | null)[][]; // 10 rows, 9 cols

export interface Move {
  from: Position;
  to: Position;
  captured?: Piece;
}
