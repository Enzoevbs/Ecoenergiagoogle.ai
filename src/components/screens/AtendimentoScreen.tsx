import React from 'react';
import { ScreenView } from '../../types';
import { WalkingEarthSVG } from '../Mascots';

interface AtendimentoScreenProps {
  onNavigate: (screen: ScreenView) => void;
}

export const AtendimentoScreen: React.FC<AtendimentoScreenProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col items-center justify-between min-h-[480px] w-full px-6 py-4 select-none relative">
      {/* Submenu Pill Buttons matching Image 3 */}
      <div className="w-full max-w-xs flex flex-col gap-5 mt-4 z-10">
        {/* SUPORTE */}
        <button
          onClick={() => onNavigate('suporte')}
          className="eco-pill-btn w-full py-4 text-base sm:text-lg font-black tracking-wider text-center cursor-pointer"
        >
          SUPORTE
        </button>

        {/* CHATBOOT */}
        <button
          onClick={() => onNavigate('chatbot')}
          className="eco-pill-btn w-full py-4 text-base sm:text-lg font-black tracking-wider text-center cursor-pointer"
        >
          CHATBOOT
        </button>

        {/* FEEDBACKS */}
        <button
          onClick={() => onNavigate('feedbacks')}
          className="eco-pill-btn w-full py-4 text-base sm:text-lg font-black tracking-wider text-center cursor-pointer"
        >
          FEEDBACKS
        </button>
      </div>

      {/* Retro Mascot carrying briefcase & juice carton at bottom (matching Image 3) */}
      <div className="w-full flex justify-center items-end mt-4 pointer-events-none">
        <WalkingEarthSVG className="w-40 h-44 -mb-2" />
      </div>
    </div>
  );
};
