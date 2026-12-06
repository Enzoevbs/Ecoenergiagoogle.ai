import React, { useState } from 'react';
import { QuizQuestion, UserProfile } from '../../types';
import { HelpCircle, CheckCircle2, XCircle, Sparkles, RotateCcw } from 'lucide-react';

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Qual o maior vilão do consumo de energia elétrica em residências brasileiras?',
    options: ['Lâmpadas LED', 'Chuveiro Elétrico', 'Televisor', 'Carregador de Celular'],
    correctIndex: 1,
    explanation: 'O chuveiro elétrico consome entre 4.500W e 7.500W de potência. Reduzir o banho para 5 minutos economiza muita energia!',
    points: 50,
  },
  {
    id: 2,
    question: 'O que significa o selo Procel de economia nas etiquetas de eletrodomésticos?',
    options: [
      'Aparelho fabricado com plástico reciclado',
      'Aparelho mais resistente a quedas',
      'Indica alta eficiência energética (Classe A)',
      'Garantia vitalícia de fábrica',
    ],
    correctIndex: 2,
    explanation: 'Aparelhos com Selo Procel Classe A consomem até 30% menos eletricidade que modelos antigos!',
    points: 50,
  },
  {
    id: 3,
    question: 'Deixar aparelhos em modo Stand-by (luzinha vermelha acesa) consome energia?',
    options: ['Não, é insignificante', 'Sim, pode representar até 12% da conta', 'Apenas se estiver quente', 'Somente no inverno'],
    correctIndex: 1,
    explanation: 'O "consumo fantasma" em stand-by acumula gastos desnecessários ao longo do mês!',
    points: 50,
  },
  {
    id: 4,
    question: 'Qual é a temperatura ideal recomendada para o ar-condicionado em termos de conforto e economia?',
    options: ['17°C', '20°C', '23°C', '26°C'],
    correctIndex: 2,
    explanation: 'A 23°C o motor do ar-condicionado trabalha com eficiência térmica ideal sem sobrecarregar o compressor.',
    points: 50,
  },
];

interface QuizScreenProps {
  user: UserProfile;
  onRewardPoints: (points: number) => void;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({ user, onRewardPoints }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [scorePoints, setScorePoints] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQ = QUIZ_QUESTIONS[currentIndex];

  const handleSelect = (index: number) => {
    if (isSubmitted) return;
    setSelectedOption(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null) return;
    setIsSubmitted(true);
    if (selectedOption === currentQ.correctIndex) {
      setScorePoints((prev) => prev + currentQ.points);
    }
  };

  const handleNext = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setQuizFinished(true);
      onRewardPoints(scorePoints);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setScorePoints(0);
    setQuizFinished(false);
  };

  return (
    <div className="w-full flex flex-col items-center justify-start p-4 select-none max-w-md mx-auto min-h-[460px]">
      {!quizFinished ? (
        <div className="w-full flex flex-col gap-4">
          {/* Quiz Header Progress */}
          <div className="flex items-center justify-between bg-white/90 px-4 py-2.5 rounded-full border-2 border-[#61e03b] shadow-xs">
            <span className="font-black text-xs text-[#0c6b37]">
              Pergunta {currentIndex + 1} de {QUIZ_QUESTIONS.length}
            </span>
            <span className="font-extrabold text-xs text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <Sparkles className="w-3 h-3 fill-amber-500" />
              {scorePoints} pts ganhos
            </span>
          </div>

          {/* Question Card */}
          <div className="bg-white border-2 border-[#0c6b37] rounded-3xl p-4 shadow-sm flex flex-col gap-3">
            <h3 className="font-black text-sm text-[#07381c] leading-snug">
              {currentQ.question}
            </h3>

            {/* Options */}
            <div className="flex flex-col gap-2 mt-1">
              {currentQ.options.map((option, idx) => {
                let btnStyle = "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100";

                if (selectedOption === idx) {
                  btnStyle = "bg-[#61e03b] border-[#0c6b37] text-[#07381c] font-black";
                }

                if (isSubmitted) {
                  if (idx === currentQ.correctIndex) {
                    btnStyle = "bg-emerald-500 border-emerald-700 text-white font-black";
                  } else if (selectedOption === idx && idx !== currentQ.correctIndex) {
                    btnStyle = "bg-red-400 border-red-600 text-white font-black";
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleSelect(idx)}
                    disabled={isSubmitted}
                    className={`w-full text-left p-3 text-xs rounded-2xl border-2 transition-all font-bold flex items-center justify-between cursor-pointer ${btnStyle}`}
                  >
                    <span>{option}</span>
                    {isSubmitted && idx === currentQ.correctIndex && (
                      <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                    )}
                    {isSubmitted && selectedOption === idx && idx !== currentQ.correctIndex && (
                      <XCircle className="w-4 h-4 text-white shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation box after submission */}
            {isSubmitted && (
              <div className="mt-2 bg-emerald-50 border border-emerald-300 rounded-2xl p-3 text-xs font-bold text-emerald-900 animate-fade-in">
                <span className="block font-black uppercase text-[10px] text-emerald-700 mb-0.5">
                  💡 Explicação EcoBot:
                </span>
                {currentQ.explanation}
              </div>
            )}
          </div>

          {/* Action button */}
          {!isSubmitted ? (
            <button
              onClick={handleSubmitAnswer}
              disabled={selectedOption === null}
              className={`eco-pill-btn w-full py-3 text-sm font-black uppercase ${
                selectedOption === null ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              Confirmar Resposta
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="eco-pill-btn w-full py-3 text-sm font-black uppercase cursor-pointer"
            >
              {currentIndex < QUIZ_QUESTIONS.length - 1 ? 'Próxima Pergunta →' : 'Ver Resultado Final 🎉'}
            </button>
          )}
        </div>
      ) : (
        /* Quiz Finished Screen */
        <div className="w-full bg-white border-4 border-[#0c6b37] rounded-3xl p-6 shadow-md flex flex-col items-center text-center gap-4 my-auto">
          <div className="p-4 bg-[#61e03b] rounded-full border-2 border-[#0c6b37] shadow-sm">
            <Sparkles className="w-10 h-10 text-amber-900 fill-amber-400" />
          </div>

          <h3 className="font-black text-xl text-[#0c6b37] uppercase">
            Parabéns, EcoGuardião!
          </h3>

          <p className="text-xs font-bold text-slate-600">
            Você completou o Quizz Ecológico e demonstrou excelente conhecimento sobre eficiência energética!
          </p>

          <div className="w-full bg-emerald-50 rounded-2xl p-4 border border-emerald-300 flex flex-col gap-1">
            <span className="text-xs font-bold text-slate-500 uppercase">Sua Pontuação Total</span>
            <span className="font-black text-3xl text-[#0c6b37]">+{scorePoints} EcoPoints</span>
          </div>

          <button
            onClick={handleRestart}
            className="eco-pill-btn w-full py-3 text-sm font-black uppercase cursor-pointer flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Jogar Novamente</span>
          </button>
        </div>
      )}
    </div>
  );
};
