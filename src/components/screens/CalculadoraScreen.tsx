import React from 'react';
import { ScreenView } from '../../types';
import { SunMascotSVG } from '../Mascots';

interface CalculadoraScreenProps {
  onNavigate: (screen: ScreenView) => void;
}

export const CalculadoraScreen: React.FC<CalculadoraScreenProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col items-center justify-between min-h-[480px] w-full px-6 py-4 select-none relative">
      {/* Submenu Pill Buttons matching Image 4 */}
      <div className="w-full max-w-xs flex flex-col gap-5 mt-6 z-10">
        {/* USO DE ENERGIA */}
        <button
          onClick={() => onNavigate('uso_energia')}
          className="eco-pill-btn w-full py-4 text-base sm:text-lg font-black tracking-wider text-center cursor-pointer"
        >
          USO DE ENERGIA
        </button>

        {/* MONITORAMENTO */}
        <button
          onClick={() => onNavigate('monitoramento')}
          className="eco-pill-btn w-full py-4 text-base sm:text-lg font-black tracking-wider text-center cursor-pointer"
        >
          MONITORAMENTO
        </button>
      </div>

      {/* Retro Sun Mascot with red sneakers at bottom left (matching Image 4) */}
      <div className="w-full flex justify-start items-end mt-4 pointer-events-none">
        <SunMascotSVG className="w-40 h-48 -ml-4 -mb-2" />
      </div>
    </div>
  );
};
