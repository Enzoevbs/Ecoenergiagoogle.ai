import React, { useState } from 'react';
import { UserProfile, RankItem } from '../../types';
import { MedalRibbonBadge } from '../Mascots';
import { Trophy, Leaf, Zap, Award } from 'lucide-react';

interface RankingScreenProps {
  user: UserProfile;
}

const DEFAULT_RANKINGS: RankItem[] = [
  { rank: 1, name: 'Mariana Silva', ecoPoints: 3850, kwhSaved: 165, city: 'São Paulo - SP', badge: 'gold' },
  { rank: 2, name: 'Lucas Gabriel', ecoPoints: 3420, kwhSaved: 142, city: 'Rio de Janeiro - RJ', badge: 'silver' },
  { rank: 3, name: 'Ana Clara Souza', ecoPoints: 3100, kwhSaved: 128, city: 'Belo Horizonte - MG', badge: 'bronze' },
  { rank: 4, name: 'Carlos Eduardo', ecoPoints: 2840, kwhSaved: 115, city: 'Curitiba - PR' },
  { rank: 5, name: 'Beatriz Lima', ecoPoints: 2600, kwhSaved: 102, city: 'Porto Alegre - RS' },
  { rank: 6, name: 'Felipe Santos', ecoPoints: 2350, kwhSaved: 94, city: 'Salvador - BA' },
  { rank: 7, name: 'Fernanda Oliveira', ecoPoints: 2180, kwhSaved: 88, city: 'Brasília - DF' },
  { rank: 8, name: 'Rodrigo Alves', ecoPoints: 1950, kwhSaved: 76, city: 'Recife - PE' },
  { rank: 9, name: 'Camila Torres', ecoPoints: 1820, kwhSaved: 70, city: 'Fortaleza - CE' },
  { rank: 10, name: 'Gustavo Pereira', ecoPoints: 1690, kwhSaved: 65, city: 'Florianópolis - SC' },
];

export const RankingScreen: React.FC<RankingScreenProps> = ({ user }) => {
  const [selectedRank, setSelectedRank] = useState<RankItem | null>(null);

  // Merge current user into rankings if logged in
  const rankingsList: RankItem[] = DEFAULT_RANKINGS.map((item) => {
    if (user.isLoggedIn && item.rank === user.rankPosition) {
      return {
        ...item,
        name: `${user.name} (Você)`,
        ecoPoints: user.ecoPoints,
        kwhSaved: user.kwhSavedThisMonth,
        isCurrentUser: true,
      };
    }
    return item;
  });

  return (
    <div className="flex flex-col items-center justify-start w-full px-4 py-2 select-none min-h-[480px]">
      {/* Ranking List matching Image 1 layout with bright green rounded pills */}
      <div className="w-full max-w-sm flex flex-col gap-2.5 mt-1 mb-4">
        {rankingsList.map((item) => {
          const isTop3 = item.rank <= 3;

          return (
            <div
              key={item.rank}
              onClick={() => setSelectedRank(item)}
              className={`relative flex items-center justify-between px-3 py-2.5 rounded-full cursor-pointer transition-all ${
                item.isCurrentUser
                  ? 'bg-[#82f55f] ring-4 ring-[#0c6b37] scale-102 z-10 shadow-md'
                  : 'bg-[#61e03b] hover:bg-[#6ef246] shadow-[0_3px_0_#319717] active:translate-y-0.5'
              }`}
            >
              {/* Left Side: Rank Badge / Number */}
              <div className="flex items-center gap-2">
                {item.rank === 1 && <MedalRibbonBadge rank={1} className="w-8 h-9 -ml-1" />}
                {item.rank === 2 && <MedalRibbonBadge rank={2} className="w-8 h-9 -ml-1" />}
                {item.rank === 3 && <MedalRibbonBadge rank={3} className="w-8 h-9 -ml-1" />}

                {item.rank > 3 && (
                  <span className="font-black text-sm text-[#083c1e] w-7 text-center pl-1">
                    {item.rank}º
                  </span>
                )}

                {/* Name */}
                <div className="flex flex-col">
                  <span className="font-black text-xs sm:text-sm text-[#07381c] truncate max-w-[150px] sm:max-w-[180px]">
                    {item.name}
                  </span>
                  <span className="text-[10px] font-bold text-[#1a5e0b] -mt-0.5">
                    {item.city}
                  </span>
                </div>
              </div>

              {/* Right Side: EcoPoints & kWh Saved */}
              <div className="flex items-center gap-1.5 pr-2">
                <div className="text-right">
                  <span className="font-black text-xs sm:text-sm text-[#083c1e] block">
                    {item.ecoPoints.toLocaleString()} pts
                  </span>
                  <span className="text-[10px] font-extrabold text-[#115408] block -mt-0.5">
                    {item.kwhSaved} kWh
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Rank Modal Detail */}
      {selectedRank && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-[#ddf2ff] border-4 border-[#0c6b37] rounded-3xl p-5 w-full max-w-xs shadow-2xl flex flex-col items-center text-center">
            <div className="p-3 bg-[#61e03b] rounded-full border-2 border-[#0c6b37] mb-2 shadow-sm">
              <Trophy className="w-8 h-8 text-[#0c6b37]" />
            </div>

            <h3 className="font-black text-lg text-[#0c6b37] uppercase">
              {selectedRank.name}
            </h3>
            <p className="text-xs font-bold text-slate-600 mb-3">{selectedRank.city}</p>

            <div className="w-full bg-white/80 rounded-2xl p-3 border border-[#61e03b] flex flex-col gap-2 text-xs font-bold text-[#083c1e]">
              <div className="flex justify-between items-center border-b border-slate-100 pb-1">
                <span>Posição no Ranking:</span>
                <span className="font-black text-sm text-[#0c6b37]">{selectedRank.rank}º lugar</span>
              </div>
              <div className="flex justify-between items-center border-b border-slate-100 pb-1">
                <span>Pontos EcoPoints:</span>
                <span className="font-black text-sm text-[#0c6b37]">{selectedRank.ecoPoints.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Energia Economizada:</span>
                <span className="font-black text-sm text-emerald-600">{selectedRank.kwhSaved} kWh/mês</span>
              </div>
            </div>

            <button
              onClick={() => setSelectedRank(null)}
              className="eco-pill-btn mt-4 w-full py-2.5 text-xs uppercase"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
