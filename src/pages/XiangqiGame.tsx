import React from 'react';

export const XiangqiGame: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-4">
      <h2 className="text-3xl font-bold mb-4 text-red-800">中国象棋</h2>
      <div className="bg-amber-100 p-8 rounded-xl border-2 border-amber-300 mb-8 w-full max-w-md aspect-[3/4] flex items-center justify-center">
        <p className="text-stone-500 text-xl">游戏加载中...</p>
        {/* Board will go here */}
      </div>
      <p className="text-xl text-stone-600">功能正在紧锣密鼓开发中，敬请期待！</p>
    </div>
  );
};