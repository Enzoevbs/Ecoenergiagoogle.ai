import React from 'react';
import { ScreenView } from '../../types';
import { GardenerEarthSVG } from '../Mascots';

interface DiversaoScreenProps {
  onNavigate: (screen: ScreenView) => void;
}

export const DiversaoScreen: React.FC<DiversaoScreenProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col items-center justify-between min-h-[480px] w-full px-6 py-4 select-none relative">
      {/* Submenu Pill Buttons matching Image 6 */}
      <div className="w-full max-w-xs flex flex-col gap-4 mt-2 z-10">
        {/* COMPETIÇÃO */}
        <button
          onClick={() => onNavigate('competicao')}
          className="eco-pill-btn w-full py-3.5 text-base sm:text-lg font-black tracking-wider text-center cursor-pointer"
        >
          COMPETIÇÃO
        </button>

        {/* QUIZZ */}
        <button
          onClick={() => onNavigate('quizz')}
          className="eco-pill-btn w-full py-3.5 text-base sm:text-lg font-black tracking-wider text-center cursor-pointer"
        >
          QUIZZ
        </button>

        {/* VIDEOS */}
        <button
          onClick={() => onNavigate('videos')}
          className="eco-pill-btn w-full py-3.5 text-base sm:text-lg font-black tracking-wider text-center cursor-pointer"
        >
          VIDEOS
        </button>

        {/* GAMES */}
        <button
          onClick={() => onNavigate('games')}
          className="eco-pill-btn w-full py-3.5 text-base sm:text-lg font-black tracking-wider text-center cursor-pointer"
        >
          GAMES
        </button>
      </div>

      {/* Retro Gardener Earth Mascot at bottom left (matching Image 6) */}
      <div className="w-full flex justify-start items-end mt-4 pointer-events-none">
        <GardenerEarthSVG className="w-36 h-48 -ml-4 -mb-2" />
      </div>
    </div>
  );
};
