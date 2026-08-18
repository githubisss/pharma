import React from 'react';
import { Home, Stethoscope, Pill, ShieldCheck, User } from 'lucide-react';

interface BottomNavProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentTab, onTabChange }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'consultation', label: 'Consultation', icon: Stethoscope },
    { id: 'medicines', label: 'Medicines', icon: Pill },
    { id: 'safety', label: 'Safety', icon: ShieldCheck },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#EAF0F7] px-2 py-1.5 shadow-lg">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;

          return (
            <button
              key={item.id}
              id={`nav-item-${item.id}`}
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-150 relative ${
                isActive
                  ? 'text-[#2E7D5B] font-bold'
                  : 'text-[#0B2545]/70 hover:text-[#0B2545] font-medium'
              }`}
            >
              <div className={`p-1 rounded-lg transition-colors ${isActive ? 'bg-[#E8F3ED] text-[#2E7D5B]' : ''}`}>
                <Icon size={20} strokeWidth={isActive ? 2.3 : 1.8} />
              </div>
              <span className="text-[11px] leading-tight mt-0.5">{item.label}</span>
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#2E7D5B] absolute -bottom-0.5"></span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
