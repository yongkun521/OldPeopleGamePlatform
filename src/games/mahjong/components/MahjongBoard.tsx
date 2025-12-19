import React, { useEffect } from 'react';
import { useMahjongStore } from '../store';
import { MahjongTile } from './MahjongTile';
import { PlayerPosition, Tile } from '../types';
import { canWin } from '../utils';
import { cn } from '@/lib/utils';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PlayerHand: React.FC<{
  position: PlayerPosition;
  tiles: Tile[];
  isTurn: boolean;
  onTileClick: (id: string) => void;
  isMainPlayer?: boolean;
}> = ({ position, tiles, isTurn, onTileClick, isMainPlayer }) => {
  // Sort tiles for display: Hand + Drawn Tile
  // Drawn tile is usually the last one if count % 3 === 2
  
  // For opponents, we just show backs
  if (!isMainPlayer) {
    return (
      <div className={cn(
        "flex gap-1",
        position === 'top' ? "flex-row-reverse" : 
        position === 'left' ? "flex-col-reverse" : 
        position === 'right' ? "flex-col" : "flex-row"
      )}>
        {tiles.map((t) => (
          <MahjongTile 
            key={t.id} 
            tile={t} 
            isHidden 
            size="sm" 
            className={cn(
              position === 'left' || position === 'right' ? "w-8 h-6 rotate-90" : ""
            )}
          />
        ))}
      </div>
    );
  }

  // Main player
  return (
    <div className="flex items-end justify-center gap-1 min-h-[90px] px-2">
      {tiles.map((t) => (
        <MahjongTile
          key={t.id}
          tile={t}
          size="lg"
          onClick={() => onTileClick(t.id)}
          disabled={!isTurn}
        />
      ))}
    </div>
  );
};

const DiscardArea: React.FC<{ tiles: Tile[] }> = ({ tiles }) => {
  return (
    <div className="grid grid-cols-6 gap-1 content-center justify-center">
      {tiles.map((t) => (
        <MahjongTile key={t.id} tile={t} size="md" />
      ))}
    </div>
  );
};

export const MahjongBoard: React.FC = () => {
  const navigate = useNavigate();
  const store = useMahjongStore();
  const { players, currentTurn, phase, winner } = store;

  useEffect(() => {
    store.initGame();
  }, []);

  const handleTileClick = (id: string) => {
    if (phase !== 'playing' || currentTurn !== 'bottom') return;
    
    // Check if already selected
    const tile = players.bottom.hand.find(t => t.id === id);
    if (!tile) return;

    if (tile.isSelected) {
      // Confirm discard
      store.discardTile(id);
    } else {
      // Select
      store.selectTile(id);
    }
  };

  const getStatusText = () => {
    if (winner) return winner === 'bottom' ? '恭喜你！胡牌了！' : '遗憾，电脑胡牌了';
    if (phase === 'gameover') return '流局';
    if (currentTurn === 'bottom') return '轮到你了，请出牌';
    return '等待电脑出牌...';
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col w-full h-full bg-emerald-800 overflow-hidden touch-none">
      {/* Header */}
      <div className="absolute top-0 left-0 w-full p-2 flex justify-between items-center z-50 bg-black/20 text-white">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20">
          <ArrowLeft size={24} />
          <span>退出</span>
        </button>
        <div className="text-xl font-bold tracking-widest text-amber-300">
          {getStatusText()}
        </div>
        <button onClick={store.resetGame} className="p-2 rounded-full bg-white/10 hover:bg-white/20">
          <RotateCcw size={24} />
        </button>
      </div>

      {/* Main Table Area */}
      <div className="flex-1 relative flex flex-col justify-center items-center p-4">
        
        {/* Top Player (AI) */}
        <div className="absolute top-16">
          <PlayerHand 
            position="top" 
            tiles={players.top.hand} 
            isTurn={currentTurn === 'top'} 
            onTileClick={() => {}} 
          />
        </div>

        {/* Left Player (AI) */}
        <div className="absolute left-2 top-1/2 -translate-y-1/2">
          <PlayerHand 
            position="left" 
            tiles={players.left.hand} 
            isTurn={currentTurn === 'left'} 
            onTileClick={() => {}} 
          />
        </div>

        {/* Right Player (AI) */}
        <div className="absolute right-2 top-1/2 -translate-y-1/2">
          <PlayerHand 
            position="right" 
            tiles={players.right.hand} 
            isTurn={currentTurn === 'right'} 
            onTileClick={() => {}} 
          />
        </div>

        {/* Center: Discards & Info */}
        <div className="w-full max-w-lg aspect-square bg-emerald-900/50 rounded-xl border-4 border-emerald-900/30 flex flex-col items-center justify-center p-4">
          <div className="text-emerald-200/50 text-4xl font-bold mb-4">麻将</div>
          
          {/* Show latest discard vividly? Or just standard discard piles? 
              Standard layout: discards are in front of each player. 
              Simplified: One big pool? No, standard is better to track.
          */}
          
          {/* Simplified Discard Area for Mobile: Central Pool + Last Discard Highlight */}
          <div className="grid grid-cols-2 gap-4 w-full h-full">
             {/* We just show a collective pool for now or simplified view?
                 Let's try to show the LAST discard very big in the center.
             */}
             {store.lastDiscard && (
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
                 <div className="animate-bounce">
                   <MahjongTile tile={store.lastDiscard} size="lg" className="shadow-2xl ring-4 ring-yellow-400" />
                 </div>
               </div>
             )}
          </div>
        </div>
      </div>

      {/* Bottom Player (User) */}
      <div className="w-full pb-4 pt-2 bg-gradient-to-t from-black/40 to-transparent relative">
        {/* Action Buttons */}
        {currentTurn === 'bottom' && canWin(players.bottom.hand) && (
          <div className="absolute -top-16 left-1/2 -translate-x-1/2 z-20">
            <button 
              onClick={store.claimWin}
              className="bg-yellow-500 text-red-900 text-3xl font-bold px-8 py-4 rounded-full border-4 border-yellow-300 shadow-[0_0_20px_rgba(234,179,8,0.6)] animate-pulse hover:scale-110 transition-transform"
            >
              胡!
            </button>
          </div>
        )}
        
        <PlayerHand 
          position="bottom" 
          tiles={players.bottom.hand} 
          isTurn={currentTurn === 'bottom'} 
          onTileClick={handleTileClick}
          isMainPlayer
        />
      </div>

      {/* Winner Modal */}
      {winner && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl animate-in zoom-in">
            <h2 className="text-4xl font-bold mb-4 text-red-600">
              {winner === 'bottom' ? '🀄 胡牌了! 🀄' : '输了...'}
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              {winner === 'bottom' ? '恭喜您大获全胜！' : '胜败乃兵家常事，再来一局？'}
            </p>
            <button 
              onClick={store.resetGame}
              className="w-full py-4 bg-red-600 text-white text-xl font-bold rounded-xl hover:bg-red-700 transition-colors shadow-lg"
            >
              再来一局
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
