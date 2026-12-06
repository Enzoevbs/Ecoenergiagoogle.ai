import React, { useState } from 'react';
import { RewardItem, UserProfile } from '../../types';
import { Gift, Ticket, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';

const CATALOG: RewardItem[] = [
  {
    id: '1',
    title: 'Desconto de 5% na Conta de Luz',
    discountValue: '5% OFF',
    partnerName: 'Distribuidora de Energia',
    costPoints: 800,
    description: 'Válido para a próxima fatura mensal de energia elétrica residencial.',
    iconName: '⚡',
    claimed: false,
  },
  {
    id: '2',
    title: 'Kit 4 Lâmpadas LED Econômicas',
    discountValue: 'Kit Grátis',
    partnerName: 'EcoLuz Brasil',
    costPoints: 1200,
    description: 'Receba em sua casa 4 lâmpadas LED de 9W (equivalente a 60W).',
    iconName: '💡',
    claimed: false,
  },
  {
    id: '3',
    title: 'Certificado de Plantio de Árvore',
    discountValue: '1 Árvore Nativa',
    partnerName: 'Projeto SOS Mata Atlântica',
    costPoints: 500,
    description: 'Plantamos uma muda de árvore nativa em seu nome com código de rastreamento.',
    iconName: '🌳',
    claimed: false,
  },
  {
    id: '4',
    title: 'Desconto de 10% na Conta de Luz',
    discountValue: '10% OFF',
    partnerName: 'Distribuidora de Energia',
    costPoints: 1500,
    description: 'Desconto especial para usuários nível Guardião da Energia.',
    iconName: '🎁',
    claimed: false,
  },
];

interface RecompensasSubScreenProps {
  type: 'coletar_recompensa' | 'sorteios_eventos';
  user: UserProfile;
  onDeductPoints: (points: number) => boolean;
}

export const RecompensasSubScreen: React.FC<RecompensasSubScreenProps> = ({
  type,
  user,
  onDeductPoints,
}) => {
  const [rewards, setRewards] = useState<RewardItem[]>(CATALOG);
  const [claimedCode, setClaimedCode] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleClaim = (item: RewardItem) => {
    setErrorMsg(null);
    if (user.ecoPoints < item.costPoints) {
      setErrorMsg(`Você precisa de mais ${item.costPoints - user.ecoPoints} EcoPoints para resgatar este prêmio!`);
      return;
    }

    const success = onDeductPoints(item.costPoints);
    if (success) {
      const generatedCode = `ECO-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
      setRewards((prev) =>
        prev.map((r) => (r.id === item.id ? { ...r, claimed: true } : r))
      );
      setClaimedCode(`Cupom Gerado: ${generatedCode} (${item.title})`);
    }
  };

  if (type === 'sorteios_eventos') {
    return (
      <div className="w-full flex flex-col gap-4 p-4 select-none max-w-md mx-auto">
        <div className="bg-white border-2 border-[#0c6b37] rounded-3xl p-4 shadow-sm flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <Ticket className="w-5 h-5 text-[#61e03b] fill-[#0c6b37]" />
            <span className="font-black text-sm text-[#0c6b37] uppercase">Sorteios Mensais & Eventos</span>
          </div>

          <div className="bg-[#eefbe8] border-2 border-[#61e03b] rounded-2xl p-3 flex flex-col gap-2">
            <span className="font-black text-xs text-[#07381c]">🎟️ Sorteio Mensal: Vale-Compras R$ 500 em Painel Solar</span>
            <p className="text-[11px] font-bold text-slate-600">
              Próximo sorteio dia 30 deste mês. A cada 100 EcoPoints acumulados, você ganha 1 bilhete automático!
            </p>
            <div className="flex justify-between items-center text-xs font-black text-[#0c6b37] mt-1 border-t pt-2 border-[#61e03b]">
              <span>Seus Bilhetes:</span>
              <span className="bg-[#61e03b] px-3 py-0.5 rounded-full text-[#083c1e]">
                {Math.floor(user.ecoPoints / 100)} Bilhetes
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-3 p-4 select-none max-w-md mx-auto">
      {/* Balance Indicator */}
      <div className="bg-white/90 border-2 border-[#61e03b] rounded-2xl p-3 flex justify-between items-center shadow-xs">
        <span className="font-black text-xs text-[#07381c] uppercase">Seu Saldo de EcoPoints</span>
        <span className="font-black text-sm text-amber-800 bg-amber-100 px-3 py-0.5 rounded-full border border-amber-300 flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 fill-amber-500" />
          {user.ecoPoints.toLocaleString()} pts
        </span>
      </div>

      {errorMsg && (
        <div className="bg-red-50 border border-red-300 text-red-800 p-3 rounded-2xl text-xs font-bold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Catalog List */}
      <div className="flex flex-col gap-3">
        {rewards.map((item) => (
          <div
            key={item.id}
            className="bg-white border-2 border-[#0c6b37] rounded-2xl p-3.5 shadow-xs flex flex-col gap-2"
          >
            <div className="flex justify-between items-start gap-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{item.iconName}</span>
                <div>
                  <h4 className="font-black text-xs text-[#07381c]">{item.title}</h4>
                  <span className="text-[10px] font-bold text-slate-500">{item.partnerName}</span>
                </div>
              </div>

              <span className="bg-amber-100 text-amber-900 font-black text-xs px-2.5 py-1 rounded-full shrink-0 border border-amber-300">
                {item.costPoints} pts
              </span>
            </div>

            <p className="text-[11px] font-bold text-slate-600 leading-snug">{item.description}</p>

            <div className="flex justify-end mt-1">
              {item.claimed ? (
                <span className="text-xs font-black text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Resgatado!
                </span>
              ) : (
                <button
                  onClick={() => handleClaim(item)}
                  className="eco-pill-btn px-4 py-1.5 text-xs uppercase cursor-pointer"
                >
                  Resgatar
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Claimed Code Modal */}
      {claimedCode && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white border-4 border-[#0c6b37] rounded-3xl p-5 w-full max-w-xs text-center flex flex-col items-center gap-3">
            <CheckCircle2 className="w-12 h-12 text-[#61e03b] fill-[#0c6b37]" />
            <h4 className="font-black text-base text-[#0c6b37] uppercase">Recompensa Resgatada!</h4>
            <p className="text-xs font-bold text-slate-700 bg-emerald-50 p-3 rounded-2xl border border-emerald-300">
              {claimedCode}
            </p>
            <p className="text-[10px] text-slate-500 font-bold">
              Apresente ou insira este código no aplicativo da sua distribuidora para validar o desconto.
            </p>
            <button
              onClick={() => setClaimedCode(null)}
              className="eco-pill-btn w-full py-2.5 text-xs uppercase"
            >
              OK, Entendido!
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
