import React, { useState } from 'react';
import { UserProfile } from '../../types';
import { ReaderEarthSVG } from '../Mascots';

interface LoginScreenProps {
  user: UserProfile;
  onLogin: (name: string, email: string) => void;
  onSkip: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ user, onLogin, onSkip }) => {
  const [name, setName] = useState(user.name || 'EcoGuardião');
  const [email, setEmail] = useState(user.email || 'guardiao@ecoenergia.com');
  const [password, setPassword] = useState('••••••••');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalName = name.trim() || 'EcoGuardião';
    const finalEmail = email.trim() || 'guardiao@ecoenergia.com';
    onLogin(finalName, finalEmail);
  };

  return (
    <div className="flex flex-col items-center justify-between min-h-[500px] w-full px-6 py-2 select-none relative">
      {/* Login Form Container */}
      <form onSubmit={handleSubmit} className="w-full max-w-xs flex flex-col gap-4 mt-2">
        {/* NOME */}
        <div className="flex flex-col items-center">
          <label className="text-xs font-black tracking-wider text-[#083c1e] mb-1 uppercase">
            NOME
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Digite seu nome..."
            className="w-full bg-[#61e03b] text-[#07381c] font-bold text-center py-3 px-4 rounded-full border-2 border-[#39a118] placeholder-[#1c5c0a] outline-none shadow-[0_4px_0_#319717] focus:ring-2 focus:ring-[#0c6b37]"
          />
        </div>

        {/* EMAIL */}
        <div className="flex flex-col items-center">
          <label className="text-xs font-black tracking-wider text-[#083c1e] mb-1 uppercase">
            EMAIL
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seu.email@exemplo.com"
            className="w-full bg-[#61e03b] text-[#07381c] font-bold text-center py-3 px-4 rounded-full border-2 border-[#39a118] placeholder-[#1c5c0a] outline-none shadow-[0_4px_0_#319717] focus:ring-2 focus:ring-[#0c6b37]"
          />
        </div>

        {/* SENHA */}
        <div className="flex flex-col items-center">
          <label className="text-xs font-black tracking-wider text-[#083c1e] mb-1 uppercase">
            SENHA
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full bg-[#61e03b] text-[#07381c] font-bold text-center py-3 px-4 rounded-full border-2 border-[#39a118] placeholder-[#1c5c0a] outline-none shadow-[0_4px_0_#319717] focus:ring-2 focus:ring-[#0c6b37]"
          />
        </div>

        {/* LOGIN BUTTON */}
        <div className="mt-2 flex flex-col gap-2">
          <button
            type="submit"
            className="eco-pill-btn w-full py-3 text-base text-center cursor-pointer uppercase"
          >
            LOGIN
          </button>

          <button
            type="button"
            onClick={() => onLogin('Visitante Eco', 'visitante@ecoenergia.com')}
            className="text-xs font-bold text-[#0c6b37] hover:underline text-center mt-1 cursor-pointer"
          >
            Acessar Protótipo sem Login &rarr;
          </button>
        </div>
      </form>

      {/* Retro Reader Earth Mascot at bottom left (matching Image 5) */}
      <div className="w-full flex justify-start items-end mt-4 pointer-events-none">
        <ReaderEarthSVG className="w-40 h-36 -ml-2 -mb-2" />
      </div>
    </div>
  );
};
