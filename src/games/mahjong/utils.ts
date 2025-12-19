import { Tile, Suit } from './types';
import { SUITS, FENG_VALUES, JIAN_VALUES } from './constants';

// Fisher-Yates shuffle
export const shuffle = <T>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const getSuitOrder = (suit: Suit): number => {
  return SUITS.indexOf(suit);
};

const getValueOrder = (tile: Tile): number => {
  if (typeof tile.value === 'number') return tile.value;
  if (tile.suit === 'feng') return FENG_VALUES.indexOf(tile.value as any) + 1;
  if (tile.suit === 'jian') return JIAN_VALUES.indexOf(tile.value as any) + 1;
  return 0;
};

export const sortHand = (hand: Tile[]): Tile[] => {
  return [...hand].sort((a, b) => {
    const suitOrderA = getSuitOrder(a.suit);
    const suitOrderB = getSuitOrder(b.suit);
    if (suitOrderA !== suitOrderB) return suitOrderA - suitOrderB;
    return getValueOrder(a) - getValueOrder(b);
  });
};

// --- Win Check Logic ---

// Convert tiles to a frequency map for easier checking
// Key: "suit-value" e.g., "wan-1", "feng-dong"
const getTileKey = (tile: Tile): string => `${tile.suit}-${tile.value}`;

export const canWin = (hand: Tile[]): boolean => {
  // Standard win: 4 sets + 1 pair = 14 tiles
  // Or 13 tiles + win on draw (but usually we check with 14 tiles)
  if (hand.length % 3 !== 2) return false;

  const counts: Record<string, number> = {};
  hand.forEach(t => {
    const key = getTileKey(t);
    counts[key] = (counts[key] || 0) + 1;
  });

  const keys = Object.keys(counts);

  // Try to find the pair (Jiang)
  for (const key of keys) {
    if (counts[key] >= 2) {
      // Remove pair
      counts[key] -= 2;
      if (checkSets(counts)) return true;
      // Backtrack
      counts[key] += 2;
    }
  }

  return false;
};

const checkSets = (counts: Record<string, number>): boolean => {
  // Deep copy counts because we modify it in recursion
  // Actually we can just iterate.
  // We need to check if all remaining tiles form triplets (AAA) or sequences (ABC)
  
  const keys = Object.keys(counts).filter(k => counts[k] > 0);
  if (keys.length === 0) return true;

  // Sort keys to handle sequences deterministically
  // But keys are strings... we need to parse them back to sort?
  // Or just pick the first available tile and try to form a set with it.
  
  // Let's implement a recursive subtraction
  return canFormSets(counts);
};

const canFormSets = (counts: Record<string, number>): boolean => {
  // Find first tile with count > 0
  let firstKey = null;
  for (const key in counts) {
    if (counts[key] > 0) {
      firstKey = key;
      break;
    }
  }
  
  if (!firstKey) return true; // All tiles used

  const [suit, valStr] = firstKey.split('-');
  
  // 1. Try Triplet (AAA)
  if (counts[firstKey] >= 3) {
    counts[firstKey] -= 3;
    if (canFormSets(counts)) return true;
    counts[firstKey] += 3; // Backtrack
  }

  // 2. Try Sequence (ABC) - Only for number suits
  if (suit !== 'feng' && suit !== 'jian') {
    const val = parseInt(valStr);
    if (val <= 7) { // Can start sequence at 1..7 (forming 1-2-3 ... 7-8-9)
      const key2 = `${suit}-${val + 1}`;
      const key3 = `${suit}-${val + 2}`;
      
      if (counts[key2] > 0 && counts[key3] > 0) {
        counts[firstKey]--;
        counts[key2]--;
        counts[key3]--;
        if (canFormSets(counts)) return true;
        // Backtrack
        counts[firstKey]++;
        counts[key2]++;
        counts[key3]++;
      }
    }
  }

  return false;
};
