import React from 'react';
import { ScreenView, UserProfile } from '../types';
import { ThermometerEarthSVG } from './Mascots';
import { ArrowLeft, Sparkles, User, Smartphone, Maximize2, LogOut } from 'lucide-react';

interface HeaderProps {
  currentScreen: ScreenView;
  onNavigate: (screen: ScreenView) => void;
  user: UserProfile;
  isPhoneFrame: boolean;
  onTogglePhoneFrame: () => void;
  onLogout?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentScreen,
  onNavigate,
  user,
  isPhoneFrame,
  onTogglePhoneFrame,
  onLogout,
}) => {
  const getSubBadgeText = () => {
    switch (currentScreen) {
      case 'login':
        return 'SEJAM BEM-VINDOS';
      case 'diversao':
        return 'DIVERSÃO';
      case 'calculadora':
        return 'CALCULADORA';
      case 'recompensas':
        return 'RECOMPENSAS';
      case 'atendimento':
        return 'ATENDIMENTO';
      case 'ranking':
        return 'RANKING GERAL';
      case 'uso_energia':
        return 'CALCULADORA DE USO';
      case 'monitoramento':
        return 'MONITORAMENTO DE CONSUMO';
      case 'competicao':
        return 'COMPETIÇÃO E DESAFIOS';
      case 'quizz':
        return 'QUIZZ ECOLÓGICO';
      case 'videos':
        return 'VÍDEOS E DICAS';
      case 'games':
        return 'GAMES ECOLÓGICOS';
      case 'coletar_recompensa':
        return 'COLETAR RECOMPENSAS';
      case 'sorteios_eventos':
        return 'SORTEIOS E EVENTOS';
      case 'suporte':
        return 'SUPORTE TÉCNICO';
      case 'chatbot':
        return 'ECOBOT CHATBOT';
      case 'feedbacks':
        return 'FEEDBACKS E SUGESTÕES';
      default:
        return null;
    }
  };

  const badgeText = getSubBadgeText();
  const showBackButton = currentScreen !== 'login' && currentScreen !== 'main_menu';

  const handleBack = () => {
    if (
      ['uso_energia', 'monitoramento'].includes(currentScreen)
    ) {
      onNavigate('calculadora');
    } else if (
      ['competicao', 'quizz', 'videos', 'games'].includes(currentScreen)
    ) {
      onNavigate('diversao');
    } else if (
      ['coletar_recompensa', 'sorteios_eventos'].includes(currentScreen)
    ) {
      onNavigate('recompensas');
    } else if (
      ['suporte', 'chatbot', 'feedbacks'].includes(currentScreen)
    ) {
      onNavigate('atendimento');
    } else if (currentScreen === 'ranking') {
      onNavigate('recompensas');
    } else {
      onNavigate('main_menu');
    }
  };

  return (
    <header className="relative w-full flex flex-col items-center pt-3 pb-2 px-4 select-none">
      {/* Top Action Bar (Back, View Toggle, User Points) */}
      <div className="w-full flex items-center justify-between gap-2 mb-2">
        {showBackButton ? (
          <button
            onClick={handleBack}
            className="flex items-center gap-1 bg-white/80 hover:bg-white text-[#0c6b37] text-xs font-bold px-3 py-1.5 rounded-full border border-[#61e03b] shadow-sm transition-all"
            title="Voltar"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar</span>
          </button>
        ) : (
          <div className="w-16"></div>
        )}

        {/* View Mode Switcher (Smartphone frame vs fullscreen) */}
        <button
          onClick={onTogglePhoneFrame}
          className="flex items-center gap-1 bg-white/90 hover:bg-white text-slate-700 text-[11px] font-semibold px-2.5 py-1 rounded-full border border-slate-200 shadow-xs"
          title={isPhoneFrame ? "Modo Tela Cheia" : "Modo Smartphone"}
        >
          {isPhoneFrame ? (
            <>
              <Maximize2 className="w-3.5 h-3.5 text-[#0c6b37]" />
              <span className="hidden sm:inline">Tela Cheia</span>
            </>
          ) : (
            <>
              <Smartphone className="w-3.5 h-3.5 text-[#0c6b37]" />
              <span className="hidden sm:inline">Mockup Celular</span>
            </>
          )}
        </button>

        {/* EcoPoints badge and Desfazer Login when logged in */}
        {user.isLoggedIn ? (
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => onNavigate('recompensas')}
              className="flex items-center gap-1 bg-[#61e03b] text-[#083c1e] text-xs font-extrabold px-2.5 py-1 rounded-full shadow-xs border border-[#3fb01e] hover:brightness-105"
              title="Ver Recompensas"
            >
              <Sparkles className="w-3.5 h-3.5 text-yellow-600 fill-yellow-400" />
              <span>{user.ecoPoints.toLocaleString()} pts</span>
            </button>
            {onLogout && (
              <button
                onClick={onLogout}
                className="flex items-center gap-1 text-[11px] font-bold text-red-700 bg-red-100 hover:bg-red-200 border border-red-300 px-2 py-1 rounded-full shadow-2xs transition-colors cursor-pointer"
                title="Desfazer Login"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Desfazer Login</span>
              </button>
            )}
          </div>
        ) : (
          currentScreen !== 'login' && (
            <button
              onClick={() => onNavigate('login')}
              className="flex items-center gap-1 text-xs font-bold text-[#0c6b37] bg-white/80 px-2.5 py-1 rounded-full border border-[#61e03b]"
            >
              <User className="w-3.5 h-3.5" />
              <span>Entrar</span>
            </button>
          )
        )}
      </div>

      {/* Main Title "ECOENERGIA" with 3D Retro Effect matching Screenshots */}
      <div 
        onClick={() => onNavigate('main_menu')}
        className="cursor-pointer group flex flex-col items-center"
      >
        <h1 className="eco-3d-text text-3xl sm:text-4xl uppercase text-center tracking-tight transition-transform group-hover:scale-102">
          ECOENERGIA
        </h1>

        {/* Thermometer Earth Icon on Login / Main Menu */}
        {currentScreen === 'login' ? (
          <div className="flex items-center justify-center gap-2 mt-1">
            <span className="text-sm sm:text-base font-black text-[#083c1e] tracking-wider uppercase">
              SEJAM BEM-VINDOS
            </span>
            <ThermometerEarthSVG className="w-10 h-10 sm:w-11 sm:h-11" />
          </div>
        ) : (
          currentScreen === 'main_menu' && (
            <div className="mt-1 transform transition-transform group-hover:rotate-6">
              <ThermometerEarthSVG className="w-10 h-10 sm:w-12 sm:h-12" />
            </div>
          )
        )}
      </div>

      {/* Sub-badge pill matching the green pill titles in screenshots */}
      {badgeText && currentScreen !== 'main_menu' && currentScreen !== 'login' && (
        <div className="mt-2 mb-1">
          <div className="eco-badge-pill px-6 py-2 text-center text-sm sm:text-base tracking-wide uppercase font-black shadow-md">
            {badgeText}
          </div>
        </div>
      )}
    </header>
  );
};
