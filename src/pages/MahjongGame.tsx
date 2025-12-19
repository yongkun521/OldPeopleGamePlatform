import React from 'react';
import { MahjongBoard } from '../games/mahjong/components/MahjongBoard';

export const MahjongGame: React.FC = () => {
  return (
    <div className="w-full h-screen bg-stone-100 overflow-hidden">
      <MahjongBoard />
    </div>
  );
};
