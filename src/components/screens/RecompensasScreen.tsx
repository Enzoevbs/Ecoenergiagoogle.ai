import React from 'react';
import { ScreenView } from '../../types';
import { StarBuddiesSVG } from '../Mascots';

interface RecompensasScreenProps {
  onNavigate: (screen: ScreenView) => void;
}

export const RecompensasScreen: React.FC<RecompensasScreenProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col items-center justify-between min-h-[480px] w-full px-6 py-4 select-none relative">
      {/* Submenu Pill Buttons matching Image 7 */}
      <div className="w-full max-w-xs flex flex-col gap-5 mt-4 z-10">
        {/* VER RANKING */}
        <button
          onClick={() => onNavigate('ranking')}
          className="eco-pill-btn w-full py-4 text-base sm:text-lg font-black tracking-wider text-center cursor-pointer"
        >
          VER RANKING
        </button>

        {/* COLETAR RECOMPENSA */}
        <button
          onClick={() => onNavigate('coletar_recompensa')}
          className="eco-pill-btn w-full py-4 text-base sm:text-lg font-black tracking-wider text-center cursor-pointer"
        >
          COLETAR RECOMPENSA
        </button>

        {/* SORTEIOS/EVENTOS */}
        <button
          onClick={() => onNavigate('sorteios_eventos')}
          className="eco-pill-btn w-full py-4 text-base sm:text-lg font-black tracking-wider text-center cursor-pointer"
        >
          SORTEIOS/EVENTOS
        </button>
      </div>

      {/* Retro Star Buddies Mascot holding hands at bottom (matching Image 7) */}
      <div className="w-full flex justify-center items-end mt-4 pointer-events-none">
        <StarBuddiesSVG className="w-48 h-40 -mb-2" />
      </div>
    </div>
  );
};
