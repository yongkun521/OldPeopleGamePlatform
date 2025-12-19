import React from 'react';
import { Tile, Suit } from '../types';
import { cn } from '@/lib/utils';
import { TILE_NAMES } from '../constants';

interface MahjongTileProps {
  tile: Tile;
  isHidden?: boolean; // For opponents' hand or wall
  onClick?: () => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
}

export const MahjongTile: React.FC<MahjongTileProps> = ({
  tile,
  isHidden = false,
  onClick,
  className,
  size = 'lg',
  disabled = false
}) => {
  const sizeClasses = {
    sm: 'w-8 h-12 text-xs',   // Opponents side
    md: 'w-10 h-14 text-sm',  // Discard pile
    lg: 'w-14 h-20 text-xl',  // Player hand
  };

  const getTileContent = () => {
    if (isHidden) return null;

    // TODO: 如果未来有美术资源，可以在这里取消注释并替换路径
    // const imageSrc = `/assets/mahjong/${tile.suit}/${tile.value}.png`;
    // return <img src={imageSrc} alt={`${tile.suit}-${tile.value}`} className="w-full h-full object-contain" />;

    const colorClass = 
      tile.suit === 'wan' ? 'text-red-600' :
      tile.suit === 'tong' ? 'text-blue-600' :
      tile.suit === 'tiao' ? 'text-green-600' :
      tile.value === 'zhong' ? 'text-red-600' :
      tile.value === 'fa' ? 'text-green-600' :
      'text-black';

    let content = '';
    let subContent = '';

    if (tile.suit === 'wan') {
      const numMap: Record<number, string> = {1:'一',2:'二',3:'三',4:'四',5:'五',6:'六',7:'七',8:'八',9:'九'};
      content = numMap[tile.value as number];
      subContent = '万';
    } else if (tile.suit === 'tong') {
      content = String(tile.value);
      subContent = '筒';
    } else if (tile.suit === 'tiao') {
      content = String(tile.value);
      subContent = '条';
    } else {
      content = TILE_NAMES[tile.value as string];
    }

    return (
      <div className={cn("flex flex-col items-center justify-center font-bold h-full", colorClass)}>
        <span className="text-[1.5em] leading-none">{content}</span>
        {subContent && <span className="text-[0.6em] mt-1">{subContent}</span>}
      </div>
    );
  };

  return (
    <div
      onClick={!disabled && !isHidden ? onClick : undefined}
      className={cn(
        "relative bg-[#fdfdfd] border-2 rounded-lg shadow-md select-none transition-all duration-200",
        // 3D effect border
        "border-b-4 border-r-2 border-slate-300",
        sizeClasses[size],
        isHidden ? "bg-emerald-600 border-emerald-800" : "hover:brightness-105",
        tile.isSelected && !isHidden ? "-translate-y-4 border-amber-400 ring-2 ring-amber-400 z-10" : "",
        tile.isJustDrawn && !isHidden ? "ml-4" : "", // Separate drawn tile
        disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer",
        className
      )}
    >
      {!isHidden && (
        <div className="absolute inset-0 flex items-center justify-center">
          {getTileContent()}
        </div>
      )}
      
      {/* Back pattern for hidden tiles */}
      {isHidden && (
        <div className="w-full h-full opacity-20 bg-[radial-gradient(circle,_#fff_2px,_transparent_2px)] bg-[length:8px_8px]"></div>
      )}
    </div>
  );
};
