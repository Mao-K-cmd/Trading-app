import React from 'react';
import { Star, TrendingUp, BarChart2, Newspaper, Menu } from 'lucide-react';
import { TabId } from '../types';

interface BottomNavProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  watchlistCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onTabChange,
  watchlistCount
}) => {
  const navItems = [
    {
      id: 'watchlist' as TabId,
      label: 'Watchlist',
      icon: Star,
      badge: watchlistCount > 0 ? watchlistCount : undefined
    },
    {
      id: 'chart' as TabId,
      label: 'Chart',
      icon: TrendingUp
    },
    {
      id: 'markets' as TabId,
      label: 'Markets',
      icon: BarChart2
    },
    {
      id: 'news' as TabId,
      label: 'News',
      icon: Newspaper
    },
    {
      id: 'menu' as TabId,
      label: 'Menu',
      icon: Menu
    }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-14 bg-white border-t border-border-subtle z-50 flex justify-around items-center px-4 max-w-xl mx-auto">
      {navItems.map((item) => {
        const IconComponent = item.icon;
        const isActive = activeTab === item.id;

        return (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={`relative flex flex-col items-center justify-center pt-2 pb-1.5 h-full flex-1 transition-all duration-150 scale-95 active:scale-90 focus:outline-none ${
              isActive
                ? 'text-primary font-bold border-t-2 border-primary'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {/* Icon */}
            <div className="relative">
              <IconComponent className={`w-5 h-5 ${isActive ? 'stroke-[2.5px]' : 'stroke-[2px]'}`} />
              {/* Badge for Watchlist */}
              {item.badge !== undefined && (
                <span className="absolute -top-1.5 -right-2.5 bg-amber-500 text-white text-[8px] font-bold h-4 min-w-4 px-1 rounded-full flex items-center justify-center border border-white">
                  {item.badge}
                </span>
              )}
            </div>

            {/* Label */}
            <span className="text-[10px] tracking-wider uppercase font-semibold font-sans mt-1">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
