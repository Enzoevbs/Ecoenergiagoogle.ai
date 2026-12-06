import React, { useState } from 'react';
import { HelpCircle, MessageSquare, Star, Send, CheckCircle2 } from 'lucide-react';

const FAQS = [
  { q: 'Como acúmulo EcoPoints no aplicativo?', a: 'Você ganha EcoPoints participando de quizzes, mantendo sua conta de luz em queda e completando os jogos diários!' },
  { q: 'Como troco meus pontos por descontos?', a: 'Vá em RECOMPENSAS > COLETAR RECOMPENSA, selecione o cupom desejado e clique em Resgatar.' },
  { q: 'A calculadora de energia é precisa?', a: 'Sim! Utilizamos a potência média certificada pelo Inmetro e a tarifa média da sua distribuidora regional.' },
];

export const SuporteFeedbacksScreen: React.FC<{ type: 'suporte' | 'feedbacks' }> = ({ type }) => {
  const [ticketText, setTicketText] = useState('');
  const [ticketSent, setTicketSent] = useState(false);

  const [rating, setRating] = useState(5);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbacks, setFeedbacks] = useState([
    { name: 'Ana P.', text: 'Adorei a calculadora! Consegui ver que meu chuveiro antigo gastava demais.', stars: 5 },
    { name: 'Carlos M.', text: 'O quiz é super divertido de jogar com as crianças.', stars: 5 },
  ]);

  const handleSendTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (ticketText.trim()) {
      setTicketSent(true);
      setTicketText('');
    }
  };

  const handleSendFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (feedbackText.trim()) {
      setFeedbacks([{ name: 'Você', text: feedbackText, stars: rating }, ...feedbacks]);
      setFeedbackText('');
    }
  };

  if (type === 'suporte') {
    return (
      <div className="w-full flex flex-col gap-4 p-4 select-none max-w-md mx-auto">
        <div className="bg-white border-2 border-[#0c6b37] rounded-3xl p-4 shadow-sm flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#61e03b] fill-[#0c6b37]" />
            <span className="font-black text-sm text-[#0c6b37] uppercase">Perguntas Frequentes (FAQ)</span>
          </div>

          <div className="flex flex-col gap-2">
            {FAQS.map((faq, i) => (
              <div key={i} className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 text-xs">
                <span className="font-black text-[#07381c] block mb-1">❓ {faq.q}</span>
                <p className="font-bold text-slate-700">{faq.a}</p>
              </div>
            ))}
          </div>

          <hr className="my-1 border-slate-200" />

          <form onSubmit={handleSendTicket} className="flex flex-col gap-2">
            <span className="font-black text-xs text-[#07381c] uppercase">Enviar Mensagem para o Suporte</span>
            <textarea
              rows={3}
              value={ticketText}
              onChange={(e) => setTicketText(e.target.value)}
              placeholder="Descreva sua dúvida ou problema técnico..."
              className="w-full bg-slate-50 border-2 border-[#61e03b] rounded-2xl p-3 text-xs font-bold text-slate-800 outline-none"
            />
            <button type="submit" className="eco-pill-btn py-2.5 text-xs uppercase cursor-pointer">
              Enviar Chamado
            </button>
            {ticketSent && (
              <span className="text-xs font-bold text-emerald-700 flex items-center gap-1 justify-center mt-1">
                <CheckCircle2 className="w-4 h-4" /> Mensagem enviada com sucesso!
              </span>
            )}
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-4 p-4 select-none max-w-md mx-auto">
      <div className="bg-white border-2 border-[#0c6b37] rounded-3xl p-4 shadow-sm flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-[#61e03b] fill-[#0c6b37]" />
          <span className="font-black text-sm text-[#0c6b37] uppercase">Deixe seu Feedback</span>
        </div>

        <form onSubmit={handleSendFeedback} className="flex flex-col gap-2">
          <div className="flex items-center gap-1 justify-center my-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <button
                type="button"
                key={s}
                onClick={() => setRating(s)}
                className="p-1 cursor-pointer"
              >
                <Star
                  className={`w-6 h-6 ${
                    s <= rating ? 'text-amber-400 fill-amber-400' : 'text-slate-300'
                  }`}
                />
              </button>
            ))}
          </div>

          <textarea
            rows={2}
            value={feedbackText}
            onChange={(e) => setFeedbackText(e.target.value)}
            placeholder="O que achou do app Ecoenergia?"
            className="w-full bg-slate-50 border-2 border-[#61e03b] rounded-2xl p-3 text-xs font-bold text-slate-800 outline-none"
          />

          <button type="submit" className="eco-pill-btn py-2 text-xs uppercase cursor-pointer">
            Publicar Feedback
          </button>
        </form>

        <div className="flex flex-col gap-2 mt-2">
          <span className="font-black text-xs text-[#07381c] uppercase">Avaliações da Comunidade</span>
          {feedbacks.map((f, i) => (
            <div key={i} className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 text-xs">
              <div className="flex justify-between items-center mb-1">
                <span className="font-black text-[#07381c]">{f.name}</span>
                <div className="flex text-amber-400">
                  {Array.from({ length: f.stars }).map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="font-bold text-slate-700">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
