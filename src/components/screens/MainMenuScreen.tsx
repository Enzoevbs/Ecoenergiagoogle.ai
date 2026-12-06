import React from 'react';
import { ScreenView, UserProfile } from '../../types';
import { WalkingEarthSVG } from '../Mascots';
import { User } from 'lucide-react';

interface MainMenuScreenProps {
  onNavigate: (screen: ScreenView) => void;
  user?: UserProfile;
  onLogout?: () => void;
}

export const MainMenuScreen: React.FC<MainMenuScreenProps> = ({ onNavigate, user, onLogout }) => {
  return (
    <div className="flex flex-col items-center justify-between min-h-[480px] w-full px-6 py-4 select-none relative">
      {/* User Greeting Bar */}
      {user?.isLoggedIn && (
        <div className="w-full max-w-xs flex items-center justify-center bg-white/95 border-2 border-[#0c6b37] rounded-full px-4 py-1.5 shadow-sm text-xs font-black text-[#083c1e] z-10 mb-1">
          <div className="flex items-center gap-1.5 truncate">
            <User className="w-3.5 h-3.5 text-[#0c6b37]" />
            <span className="truncate">Olá, {user.name || 'Guardião'}!</span>
          </div>
        </div>
      )}

      {/* Primary Pill Navigation Buttons matching Image 2 */}
      <div className="w-full max-w-xs flex flex-col gap-4 mt-1 z-10">
        {/* DIVERSÃO */}
        <button
          onClick={() => onNavigate('diversao')}
          className="eco-pill-btn w-full py-3.5 text-lg font-black tracking-wider text-center cursor-pointer shadow-md"
        >
          DIVERSÃO
        </button>

        {/* CALCULADORA */}
        <button
          onClick={() => onNavigate('calculadora')}
          className="eco-pill-btn w-full py-3.5 text-lg font-black tracking-wider text-center cursor-pointer shadow-md"
        >
          CALCULADORA
        </button>

        {/* RECOMPENSAS */}
        <button
          onClick={() => onNavigate('recompensas')}
          className="eco-pill-btn w-full py-3.5 text-lg font-black tracking-wider text-center cursor-pointer shadow-md"
        >
          RECOMPENSAS
        </button>

        {/* ATENDIMENTO */}
        <button
          onClick={() => onNavigate('atendimento')}
          className="eco-pill-btn w-full py-3.5 text-lg font-black tracking-wider text-center cursor-pointer shadow-md"
        >
          ATENDIMENTO
        </button>
      </div>

      {/* Retro Mascot character at bottom right (matching Image 2) */}
      <div className="w-full flex justify-end items-end mt-2 pointer-events-none">
        <WalkingEarthSVG className="w-36 h-44 -mr-4 -mb-2" />
      </div>
    </div>
  );
};
