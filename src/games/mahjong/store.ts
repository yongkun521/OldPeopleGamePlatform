import { create } from 'zustand';
import { GameState, PlayerPosition, Tile, Player } from './types';
import { generateInitialWall, SUITS } from './constants';
import { shuffle, sortHand, canWin } from './utils';

interface MahjongStore extends GameState {
  initGame: () => void;
  selectTile: (tileId: string | null) => void;
  discardTile: (tileId: string) => void;
  drawTile: () => void;
  aiTurn: () => Promise<void>;
  resetGame: () => void;
  claimWin: () => void;
}

const INITIAL_PLAYER_STATE: Player = {
  position: 'bottom', // placeholder
  hand: [],
  discards: [],
  melds: [],
  isTurn: false,
  isAi: false,
  score: 0
};

export const useMahjongStore = create<MahjongStore>((set, get) => ({
  phase: 'dealing',
  players: {
    bottom: { ...INITIAL_PLAYER_STATE, position: 'bottom', isAi: false },
    right: { ...INITIAL_PLAYER_STATE, position: 'right', isAi: true },
    top: { ...INITIAL_PLAYER_STATE, position: 'top', isAi: true },
    left: { ...INITIAL_PLAYER_STATE, position: 'left', isAi: true },
  },
  wall: [],
  currentTurn: 'bottom',
  lastDiscard: null,
  winner: null,
  pendingAction: false,

  initGame: () => {
    const wall = shuffle(generateInitialWall());
    const players = { ...get().players };

    // Deal 13 tiles to each player
    (['bottom', 'right', 'top', 'left'] as PlayerPosition[]).forEach(pos => {
      players[pos] = {
        ...players[pos],
        hand: sortHand(wall.splice(0, 13)),
        discards: [],
        melds: [],
        isTurn: pos === 'bottom', // Bottom starts
        score: 0
      };
    });

    set({
      phase: 'playing',
      players,
      wall,
      currentTurn: 'bottom',
      lastDiscard: null,
      winner: null
    });
    
    // If bottom starts, they need to draw first? 
    // Usually dealer has 14 tiles. Let's simulate dealer drawing first.
    get().drawTile();
  },

  resetGame: () => {
    get().initGame();
  },

  claimWin: () => {
    const { players, currentTurn } = get();
    if (currentTurn === 'bottom' && canWin(players.bottom.hand)) {
      set({ winner: 'bottom', phase: 'gameover' });
    }
  },

  selectTile: (tileId) => {
    const players = { ...get().players };
    const p = players.bottom;
    
    // Toggle selection
    p.hand = p.hand.map(t => ({
      ...t,
      isSelected: t.id === tileId ? !t.isSelected : false // Only one selected
    }));

    set({ players });
  },

  drawTile: () => {
    const { wall, currentTurn, players } = get();
    if (wall.length === 0) {
      set({ phase: 'gameover' }); // Draw game
      return;
    }

    const newWall = [...wall];
    const tile = newWall.shift()!;
    tile.isJustDrawn = true;

    const newPlayers = { ...players };
    newPlayers[currentTurn].hand.push(tile);
    // Auto sort for AI, keep unsorted for Player? 
    // Usually drawn tile is separate. 
    // For simplicity, we add it. Ideally it should be separate visually.
    
    // Check Win for AI immediately?
    
    set({
      wall: newWall,
      players: newPlayers
    });
  },

  discardTile: (tileId) => {
    const { players, currentTurn } = get();
    const player = players[currentTurn];
    
    const tileIndex = player.hand.findIndex(t => t.id === tileId);
    if (tileIndex === -1) return;

    const tile = player.hand[tileIndex];
    
    // Remove from hand
    const newHand = [...player.hand];
    newHand.splice(tileIndex, 1);
    
    // Sort hand after discard (clear just drawn status)
    const sortedHand = sortHand(newHand.map(t => ({ ...t, isJustDrawn: false, isSelected: false })));

    const newPlayers = {
      ...players,
      [currentTurn]: {
        ...player,
        hand: sortedHand,
        discards: [...player.discards, tile],
        isTurn: false
      }
    };

    // Determine next turn
    const positions: PlayerPosition[] = ['bottom', 'right', 'top', 'left'];
    const nextIdx = (positions.indexOf(currentTurn) + 1) % 4;
    const nextTurn = positions[nextIdx];

    newPlayers[nextTurn].isTurn = true;

    set({
      players: newPlayers,
      currentTurn: nextTurn,
      lastDiscard: tile
    });

    // Trigger AI if next is AI
    if (newPlayers[nextTurn].isAi) {
      setTimeout(() => get().aiTurn(), 1000);
    }
  },

  aiTurn: async () => {
    const { currentTurn, players, winner } = get();
    if (winner) return;

    // 1. Draw
    get().drawTile();
    
    // 2. Check Win
    const hand = get().players[currentTurn].hand;
    if (canWin(hand)) {
      set({ winner: currentTurn, phase: 'gameover' });
      return;
    }

    // 3. Think (Delay)
    await new Promise(resolve => setTimeout(resolve, 500));

    // 4. Discard (Random for now)
    // Avoid discarding the just drawn tile if possible to make it look real?
    // Just discard the first one for now.
    const discardIdx = Math.floor(Math.random() * hand.length);
    const tileToDiscard = hand[discardIdx];
    
    get().discardTile(tileToDiscard.id);
  }
}));
