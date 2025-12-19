import { BoardState, Piece, PieceColor, PieceType } from './types';

export const BOARD_ROWS = 10;
export const BOARD_COLS = 9;

const createPiece = (type: PieceType, color: PieceColor, x: number, y: number): Piece => ({
  type,
  color,
  id: `${color}-${type}-${x}-${y}`
});

export const getInitialBoard = (): BoardState => {
  const board: BoardState = Array(BOARD_ROWS).fill(null).map(() => Array(BOARD_COLS).fill(null));

  const setupSide = (color: PieceColor, mainRow: number, cannonRow: number, soldierRow: number) => {
    // Main pieces
    const mainPieces: PieceType[] = ['chariot', 'horse', 'elephant', 'advisor', 'general', 'advisor', 'elephant', 'horse', 'chariot'];
    mainPieces.forEach((type, col) => {
      board[mainRow][col] = createPiece(type, color, col, mainRow);
    });

    // Cannons
    board[cannonRow][1] = createPiece('cannon', color, 1, cannonRow);
    board[cannonRow][7] = createPiece('cannon', color, 7, cannonRow);

    // Soldiers
    for (let col = 0; col < BOARD_COLS; col += 2) {
      board[soldierRow][col] = createPiece('soldier', color, col, soldierRow);
    }
  };

  // Setup Black (Top)
  setupSide('black', 0, 2, 3);

  // Setup Red (Bottom)
  setupSide('red', 9, 7, 6);

  return board;
};
