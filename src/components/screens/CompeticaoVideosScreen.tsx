import React, { useState } from 'react';
import { EcoChallenge } from '../../types';
import { Award, Video, CheckCircle2, Play, Users, Clock } from 'lucide-react';

const CHALLENGES: EcoChallenge[] = [
  {
    id: '1',
    title: 'Desafio Banho de 5 Minutos',
    description: 'Reduza a duração do banho quente para no máximo 5 minutos por 7 dias seguidos.',
    rewardPoints: 150,
    daysRemaining: 4,
    progressPercent: 60,
    completed: false,
  },
  {
    id: '2',
    title: 'Troca para Lâmpadas LED',
    description: 'Substitua pelo menos 3 lâmpadas fluorescentes ou incandescentes da sua residência por LED.',
    rewardPoints: 200,
    daysRemaining: 12,
    progressPercent: 100,
    completed: true,
  },
  {
    id: '3',
    title: 'Desconectar Stand-by Noturno',
    description: 'Desligue no filtro de linha os aparelhos em stand-by antes de dormir por 5 dias.',
    rewardPoints: 100,
    daysRemaining: 2,
    progressPercent: 40,
    completed: false,
  },
];

const VIDEOS = [
  { id: '1', title: '5 Dicas de Ouro para Baixar a Conta de Luz', duration: '3:20', author: 'EcoEnergia TV', views: '12.4k' },
  { id: '2', title: 'Como Funciona a Energia Solar Residencial?', duration: '4:15', author: 'Engenharia Verde', views: '8.9k' },
  { id: '3', title: 'Chuveiro Elétrico vs Aquecedor Solar: Qual Compensa?', duration: '5:02', author: 'Sustentabilidade Prática', views: '15.1k' },
];

export const CompeticaoVideosScreen: React.FC<{ type: 'competicao' | 'videos' }> = ({ type }) => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  if (type === 'competicao') {
    return (
      <div className="w-full flex flex-col gap-3 p-4 select-none max-w-md mx-auto">
        <div className="bg-white border-2 border-[#0c6b37] rounded-3xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <Users className="w-5 h-5 text-[#61e03b] fill-[#0c6b37]" />
            <span className="font-black text-sm text-[#0c6b37] uppercase">Desafios Comunitários Ativos</span>
          </div>

          <div className="flex flex-col gap-3">
            {CHALLENGES.map((ch) => (
              <div
                key={ch.id}
                className="bg-emerald-50/80 border-2 border-[#61e03b] rounded-2xl p-3 flex flex-col gap-2"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-black text-xs text-[#07381c]">{ch.title}</h4>
                    <p className="text-[11px] font-bold text-slate-600 mt-0.5 leading-tight">
                      {ch.description}
                    </p>
                  </div>
                  <span className="bg-amber-100 text-amber-900 font-black text-[10px] px-2 py-0.5 rounded-full shrink-0">
                    +{ch.rewardPoints} pts
                  </span>
                </div>

                <div className="w-full bg-slate-200 rounded-full h-2 border border-slate-300 overflow-hidden">
                  <div
                    style={{ width: `${ch.progressPercent}%` }}
                    className="bg-[#61e03b] h-full rounded-full"
                  ></div>
                </div>

                <div className="flex justify-between items-center text-[10px] font-bold text-slate-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {ch.daysRemaining} dias restantes
                  </span>
                  {ch.completed ? (
                    <span className="text-emerald-700 font-black flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Concluído
                    </span>
                  ) : (
                    <button className="eco-pill-btn px-3 py-1 text-[10px] uppercase">
                      Participar
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-3 p-4 select-none max-w-md mx-auto">
      <div className="bg-white border-2 border-[#0c6b37] rounded-3xl p-4 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Video className="w-5 h-5 text-[#61e03b] fill-[#0c6b37]" />
          <span className="font-black text-sm text-[#0c6b37] uppercase">Vídeos e Dicas Educativas</span>
        </div>

        <div className="flex flex-col gap-3">
          {VIDEOS.map((v) => (
            <div
              key={v.id}
              onClick={() => setActiveVideo(v.title)}
              className="bg-slate-50 border-2 border-[#61e03b] hover:border-[#0c6b37] rounded-2xl p-3 flex gap-3 items-center cursor-pointer transition-all"
            >
              <div className="w-16 h-12 bg-emerald-700 rounded-xl flex items-center justify-center shrink-0 text-white relative shadow-xs">
                <Play className="w-5 h-5 fill-current" />
                <span className="absolute bottom-1 right-1 text-[8px] bg-black/80 px-1 rounded text-white font-mono">
                  {v.duration}
                </span>
              </div>

              <div className="flex flex-col text-xs">
                <span className="font-black text-[#07381c] leading-tight line-clamp-2">{v.title}</span>
                <span className="text-[10px] font-bold text-slate-500 mt-1">{v.author} • {v.views} visualizações</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeVideo && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white border-4 border-[#0c6b37] rounded-3xl p-5 w-full max-w-xs text-center flex flex-col items-center gap-3">
            <div className="w-full aspect-video bg-slate-900 rounded-2xl flex items-center justify-center text-white font-bold text-xs p-4 border-2 border-[#61e03b]">
              ▶️ Reproduzindo: "{activeVideo}"
            </div>
            <button
              onClick={() => setActiveVideo(null)}
              className="eco-pill-btn w-full py-2.5 text-xs uppercase"
            >
              Fechar Vídeo
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
