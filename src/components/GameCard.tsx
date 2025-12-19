import React from 'react';
import { Link } from 'react-router-dom';
import { LucideIcon, PlayCircle } from 'lucide-react';
import { clsx } from 'clsx';

interface GameCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  to: string;
  color?: string; // e.g., 'bg-red-100'
  disabled?: boolean;
}

export const GameCard: React.FC<GameCardProps> = ({ 
  title, 
  description, 
  icon: Icon, 
  to, 
  color = 'bg-white',
  disabled = false
}) => {
  return (
    <div className={clsx(
      "card flex flex-col relative",
      disabled ? "opacity-60 grayscale" : "hover:scale-[1.02] transition-transform duration-200"
    )}>
      <div className={clsx("h-32 flex items-center justify-center", color)}>
        <Icon size={64} className="text-stone-700 opacity-80" />
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-2xl font-bold text-stone-800 mb-2">{title}</h3>
        <p className="text-stone-600 mb-6 flex-1 text-lg leading-relaxed">{description}</p>
        
        {disabled ? (
          <button disabled className="bg-stone-200 text-stone-500 font-bold py-3 px-6 rounded-xl text-xl w-full cursor-not-allowed">
            即将上线
          </button>
        ) : (
          <Link to={to} className="btn-primary w-full flex items-center justify-center gap-2">
            <PlayCircle size={24} />
            开始游戏
          </Link>
        )}
      </div>
    </div>
  );
};