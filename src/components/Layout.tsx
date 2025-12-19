import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Home, ChevronLeft } from 'lucide-react';

export const Layout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col max-w-lg mx-auto md:max-w-2xl lg:max-w-4xl shadow-2xl bg-amber-50 min-h-screen">
      {/* Header */}
      <header className="bg-red-700 text-amber-50 p-4 shadow-md sticky top-0 z-50 flex items-center justify-between h-16">
        <div className="flex items-center gap-2">
          {!isHome && (
            <button 
              onClick={() => navigate(-1)} 
              className="p-1 rounded-full hover:bg-red-600 active:bg-red-800 transition-colors"
              aria-label="返回上一页"
            >
              <ChevronLeft size={32} />
            </button>
          )}
          <h1 className="text-2xl font-bold tracking-wider">乐趣棋牌</h1>
        </div>
        
        {!isHome && (
          <button 
            onClick={() => navigate('/')} 
            className="p-1 rounded-full hover:bg-red-600 active:bg-red-800 transition-colors"
            aria-label="返回首页"
          >
            <Home size={28} />
          </button>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6 overflow-y-auto">
        <Outlet />
      </main>

      {/* Simple Footer */}
      <footer className="p-4 text-center text-stone-500 text-sm border-t border-amber-200/50">
        <p>© 2024 乐趣棋牌 - 老年人专属游戏平台</p>
      </footer>
    </div>
  );
};