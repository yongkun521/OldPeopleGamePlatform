import React from 'react';
import { GameCard } from '../components/GameCard';
import { Swords, Grid3x3, CircleDot, Hexagon } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="space-y-8">
      <section className="text-center space-y-2 py-4">
        <h2 className="text-3xl font-bold text-red-800">欢迎来到乐趣棋牌</h2>
        <p className="text-xl text-stone-600">请选择您想玩的游戏</p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GameCard
          title="中国象棋"
          description="经典的楚河汉界，红黑对弈。智力的较量，统帅三军。"
          icon={Swords}
          to="/game/xiangqi"
          color="bg-orange-100"
        />
        
        <GameCard
          title="中国麻将"
          description="国粹经典，碰杠胡牌。休闲娱乐，预防老年痴呆。"
          icon={Grid3x3}
          to="/game/mahjong"
          color="bg-emerald-100"
        />
        
        <GameCard
          title="五子棋"
          description="简单易学，老少皆宜。五子连珠，胜负立判。"
          icon={CircleDot}
          to="/game/gomoku"
          color="bg-blue-100"
          disabled
        />
        
        <GameCard
          title="跳棋"
          description="色彩斑斓，多人对战。一步千里，运筹帷幄。"
          icon={Hexagon}
          to="/game/checkers"
          color="bg-purple-100"
          disabled
        />
      </div>
    </div>
  );
};