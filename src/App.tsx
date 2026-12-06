import React, { useState } from 'react';
import { ScreenView, UserProfile } from './types';
import { PhoneFrame } from './components/PhoneFrame';
import { Header } from './components/Header';
import { LoginScreen } from './components/screens/LoginScreen';
import { MainMenuScreen } from './components/screens/MainMenuScreen';
import { AtendimentoScreen } from './components/screens/AtendimentoScreen';
import { CalculadoraScreen } from './components/screens/CalculadoraScreen';
import { DiversaoScreen } from './components/screens/DiversaoScreen';
import { RecompensasScreen } from './components/screens/RecompensasScreen';
import { RankingScreen } from './components/screens/RankingScreen';
import { UsoEnergiaScreen } from './components/screens/UsoEnergiaScreen';
import { MonitoramentoScreen } from './components/screens/MonitoramentoScreen';
import { QuizScreen } from './components/screens/QuizScreen';
import { GamesScreen } from './components/screens/GamesScreen';
import { CompeticaoVideosScreen } from './components/screens/CompeticaoVideosScreen';
import { RecompensasSubScreen } from './components/screens/RecompensasSubScreen';
import { ChatbotScreen } from './components/screens/ChatbotScreen';
import { SuporteFeedbacksScreen } from './components/screens/SuporteFeedbacksScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenView>('login');
  const [isPhoneFrame, setIsPhoneFrame] = useState<boolean>(true);

  const [user, setUser] = useState<UserProfile>({
    name: '',
    email: '',
    isLoggedIn: false,
    ecoPoints: 1250,
    kwhSavedThisMonth: 85,
    co2SavedKg: 7.2,
    rankPosition: 4,
    unlockedBadges: ['Primeiro Passo', 'Economizador LED'],
  });

  const handleLogin = (name: string, email: string) => {
    setUser((prev) => ({
      ...prev,
      name,
      email,
      isLoggedIn: true,
    }));
    setCurrentScreen('main_menu');
  };

  const handleLogout = () => {
    setUser((prev) => ({
      ...prev,
      isLoggedIn: false,
    }));
    setCurrentScreen('login');
  };

  const handleAddPoints = (points: number) => {
    setUser((prev) => ({
      ...prev,
      ecoPoints: prev.ecoPoints + points,
    }));
  };

  const handleDeductPoints = (points: number): boolean => {
    if (user.ecoPoints >= points) {
      setUser((prev) => ({
        ...prev,
        ecoPoints: prev.ecoPoints - points,
      }));
      return true;
    }
    return false;
  };

  const renderActiveScreen = () => {
    switch (currentScreen) {
      case 'login':
        return (
          <LoginScreen
            user={user}
            onLogin={handleLogin}
            onSkip={() => setCurrentScreen('main_menu')}
          />
        );
      case 'main_menu':
        return <MainMenuScreen onNavigate={setCurrentScreen} user={user} onLogout={handleLogout} />;
      case 'atendimento':
        return <AtendimentoScreen onNavigate={setCurrentScreen} />;
      case 'calculadora':
        return <CalculadoraScreen onNavigate={setCurrentScreen} />;
      case 'diversao':
        return <DiversaoScreen onNavigate={setCurrentScreen} />;
      case 'recompensas':
        return <RecompensasScreen onNavigate={setCurrentScreen} />;
      case 'ranking':
        return <RankingScreen user={user} />;

      // Calculadora Sub-screens
      case 'uso_energia':
        return <UsoEnergiaScreen />;
      case 'monitoramento':
        return <MonitoramentoScreen />;

      // Diversão Sub-screens
      case 'competicao':
        return <CompeticaoVideosScreen type="competicao" />;
      case 'quizz':
        return <QuizScreen user={user} onRewardPoints={handleAddPoints} />;
      case 'videos':
        return <CompeticaoVideosScreen type="videos" />;
      case 'games':
        return <GamesScreen />;

      // Recompensas Sub-screens
      case 'coletar_recompensa':
        return (
          <RecompensasSubScreen
            type="coletar_recompensa"
            user={user}
            onDeductPoints={handleDeductPoints}
          />
        );
      case 'sorteios_eventos':
        return (
          <RecompensasSubScreen
            type="sorteios_eventos"
            user={user}
            onDeductPoints={handleDeductPoints}
          />
        );

      // Atendimento Sub-screens
      case 'suporte':
        return <SuporteFeedbacksScreen type="suporte" />;
      case 'chatbot':
        return <ChatbotScreen />;
      case 'feedbacks':
        return <SuporteFeedbacksScreen type="feedbacks" />;

      default:
        return <MainMenuScreen onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <PhoneFrame isPhoneFrame={isPhoneFrame}>
      <Header
        currentScreen={currentScreen}
        onNavigate={setCurrentScreen}
        user={user}
        isPhoneFrame={isPhoneFrame}
        onTogglePhoneFrame={() => setIsPhoneFrame(!isPhoneFrame)}
        onLogout={handleLogout}
      />
      <main className="flex-1 w-full flex flex-col items-center">
        {renderActiveScreen()}
      </main>
    </PhoneFrame>
  );
}
