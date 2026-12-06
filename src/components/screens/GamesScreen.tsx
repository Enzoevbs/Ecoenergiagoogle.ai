import React, { useState, useEffect } from 'react';
import { Gamepad2, Zap, Play, RotateCcw, ShieldCheck } from 'lucide-react';

interface RoomDevice {
  id: string;
  name: string;
  watts: number;
  isOn: boolean;
  icon: string;
}

const INITIAL_DEVICES: RoomDevice[] = [
  { id: '1', name: 'Lâmpada do Quarto', watts: 15, isOn: true, icon: '💡' },
  { id: '2', name: 'Chuveiro Ligado', watts: 5500, isOn: false, icon: '🚿' },
  { id: '3', name: 'TV na Sala Vazia', watts: 120, isOn: true, icon: '📺' },
  { id: '4', name: 'Ar sem Ninguém', watts: 1200, isOn: false, icon: '❄️' },
  { id: '5', name: 'PC em Standby', watts: 250, isOn: true, icon: '💻' },
  { id: '6', name: 'Lâmpada do Cozinha', watts: 15, isOn: false, icon: '💡' },
];

export const GamesScreen: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [devices, setDevices] = useState<RoomDevice[]>(INITIAL_DEVICES);
  const [wasteScore, setWasteScore] = useState(0); // Waste meter 0 to 100
  const [pointsEarned, setPointsEarned] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  // Game Loop
  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const interval = setInterval(() => {
      // Randomly turn on devices
      setDevices((prev) => {
        const next = [...prev];
        const randomIdx = Math.floor(Math.random() * next.length);
        next[randomIdx] = { ...next[randomIdx], isOn: true };
        return next;
      });

      // Increase waste score for active devices
      setDevices((current) => {
        const activeCount = current.filter((d) => d.isOn).length;
        if (activeCount > 0) {
          setWasteScore((w) => {
            const newW = w + activeCount * 4;
            if (newW >= 100) {
              setGameOver(true);
              setIsPlaying(false);
              return 100;
            }
            return newW;
          });
        }
        return current;
      });
    }, 1200);

    return () => clearInterval(interval);
  }, [isPlaying, gameOver]);

  const handleTurnOff = (id: string) => {
    if (!isPlaying || gameOver) return;
    setDevices((prev) =>
      prev.map((d) => {
        if (d.id === id && d.isOn) {
          setPointsEarned((pts) => pts + 15);
          setWasteScore((w) => Math.max(0, w - 8));
          return { ...d, isOn: false };
        }
        return d;
      })
    );
  };

  const startGame = () => {
    setDevices(INITIAL_DEVICES.map((d) => ({ ...d, isOn: Math.random() > 0.5 })));
    setWasteScore(0);
    setPointsEarned(0);
    setGameOver(false);
    setIsPlaying(true);
  };

  return (
    <div className="w-full flex flex-col items-center justify-start p-4 select-none max-w-md mx-auto min-h-[460px]">
      <div className="w-full bg-white border-2 border-[#0c6b37] rounded-3xl p-4 shadow-sm flex flex-col gap-3">
        {/* Game Title & Header */}
        <div className="flex items-center justify-between border-b pb-2">
          <div className="flex items-center gap-2 text-[#0c6b37]">
            <Gamepad2 className="w-6 h-6 text-[#61e03b] fill-[#0c6b37]" />
            <span className="font-black text-sm uppercase">Eco Catcher: Apague as Luzes!</span>
          </div>
          <span className="font-black text-xs text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
            {pointsEarned} pts
          </span>
        </div>

        {!isPlaying && !gameOver && (
          <div className="flex flex-col items-center text-center py-6 gap-3">
            <p className="text-xs font-bold text-slate-700 leading-relaxed px-2">
              Clique nos aparelhos que acenderem para desligá-los antes que o medidor de desperdício chegue a 100%!
            </p>
            <button
              onClick={startGame}
              className="eco-pill-btn px-8 py-3 text-sm uppercase cursor-pointer flex items-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Iniciar Jogo</span>
            </button>
          </div>
        )}

        {/* Waste Bar */}
        {(isPlaying || gameOver) && (
          <div className="flex flex-col gap-1">
            <div className="flex justify-between text-[10px] font-black uppercase text-slate-600">
              <span>Nível de Desperdício</span>
              <span className={wasteScore > 70 ? 'text-red-600 font-black' : 'text-[#0c6b37]'}>
                {wasteScore}%
              </span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-3 border border-slate-300 overflow-hidden">
              <div
                style={{ width: `${wasteScore}%` }}
                className={`h-full transition-all duration-300 ${
                  wasteScore > 75 ? 'bg-red-500' : wasteScore > 40 ? 'bg-amber-500' : 'bg-[#61e03b]'
                }`}
              ></div>
            </div>
          </div>
        )}

        {/* Interactive Grid */}
        {isPlaying && (
          <div className="grid grid-cols-2 gap-2.5 my-2">
            {devices.map((device) => (
              <button
                key={device.id}
                onClick={() => handleTurnOff(device.id)}
                className={`p-3 rounded-2xl border-2 flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                  device.isOn
                    ? 'bg-red-50 border-red-500 text-red-900 shadow-md animate-pulse scale-102'
                    : 'bg-emerald-50 border-emerald-300 text-emerald-800 opacity-80'
                }`}
              >
                <span className="text-2xl">{device.icon}</span>
                <span className="font-black text-xs text-center">{device.name}</span>
                <span
                  className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full ${
                    device.isOn ? 'bg-red-500 text-white' : 'bg-emerald-500 text-white'
                  }`}
                >
                  {device.isOn ? 'DESPERDIÇANDO!' : 'Desligado'}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Game Over Screen */}
        {gameOver && (
          <div className="flex flex-col items-center text-center py-4 gap-3 bg-red-50 rounded-2xl p-4 border border-red-200">
            <h4 className="font-black text-base text-red-600 uppercase">Fim de Jogo!</h4>
            <p className="text-xs font-bold text-slate-700">
              Você acumulou <span className="font-black text-[#0c6b37]">+{pointsEarned} EcoPoints</span> para a sua conta!
            </p>
            <button
              onClick={startGame}
              className="eco-pill-btn px-6 py-2.5 text-xs uppercase cursor-pointer flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Jogar Novamente</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
