import React, { useState } from 'react';
import { Activity, Sun, AlertTriangle, TrendingDown, Clock, ShieldCheck } from 'lucide-react';

export const MonitoramentoScreen: React.FC = () => {
  const [targetCost, setTargetCost] = useState<number>(180);
  const [currentUsagePct] = useState<number>(68); // 68% of budget
  const [hasSolar, setHasSolar] = useState<boolean>(true);

  // Hourly consumption mock data
  const hourlyData = [
    { hour: '06h', kwh: 0.4, peak: false },
    { hour: '09h', kwh: 0.8, peak: false },
    { hour: '12h', kwh: 1.2, peak: false },
    { hour: '15h', kwh: 0.9, peak: false },
    { hour: '18h', kwh: 2.8, peak: true }, // Peak
    { hour: '21h', kwh: 2.4, peak: true }, // Peak
    { hour: '00h', kwh: 0.5, peak: false },
  ];

  return (
    <div className="w-full flex flex-col gap-4 p-4 select-none pb-8 max-w-md mx-auto">
      {/* Realtime Usage Gauge */}
      <div className="bg-white border-2 border-[#0c6b37] rounded-3xl p-4 shadow-sm flex flex-col items-center text-center">
        <div className="flex items-center gap-2 mb-1 text-[#0c6b37]">
          <Activity className="w-5 h-5 text-[#61e03b] fill-[#0c6b37]" />
          <span className="font-black text-xs uppercase tracking-wider">Monitoramento em Tempo Real</span>
        </div>

        {/* Progress Circle / Ring */}
        <div className="relative w-36 h-36 flex items-center justify-center my-2">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="72"
              cy="72"
              r="58"
              stroke="#e2e8f0"
              strokeWidth="12"
              fill="transparent"
            />
            <circle
              cx="72"
              cy="72"
              r="58"
              stroke="#61e03b"
              strokeWidth="12"
              strokeDasharray={364}
              strokeDashoffset={364 - (364 * currentUsagePct) / 100}
              strokeLinecap="round"
              fill="transparent"
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="font-black text-2xl text-[#0c6b37]">{currentUsagePct}%</span>
            <span className="text-[10px] font-extrabold text-slate-500 uppercase">da meta mensal</span>
          </div>
        </div>

        {/* Status text */}
        <p className="text-xs font-bold text-slate-700 mt-1">
          Gasto Atual: <span className="text-[#0c6b37] font-black">R$ 122,40</span> / Meta R$ {targetCost}
        </p>
      </div>

      {/* Peak Hours Alert Banner */}
      <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-3 flex items-start gap-3">
        <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="flex flex-col text-xs">
          <span className="font-black text-amber-900 uppercase">Horário de Pico (18h às 21h)</span>
          <span className="font-bold text-amber-700">
            A tarifa é mais cara durante o pico. Evite ligar ferro de passar, lava-louças e máquina de lavar nesse horário!
          </span>
        </div>
      </div>

      {/* Hourly Chart */}
      <div className="bg-white border-2 border-[#61e03b] rounded-2xl p-3 shadow-xs">
        <span className="font-black text-xs text-[#07381c] uppercase block mb-3">
          Consumo Hoje por Horário (kWh)
        </span>
        <div className="flex items-end justify-between h-28 pt-2 px-1 gap-1">
          {hourlyData.map((d, i) => (
            <div key={i} className="flex flex-col items-center flex-1 h-full justify-end group">
              <span className="text-[9px] font-extrabold text-slate-600 mb-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {d.kwh}
              </span>
              <div
                style={{ height: `${(d.kwh / 3) * 100}%` }}
                className={`w-full max-w-[24px] rounded-t-md transition-all ${
                  d.peak ? 'bg-amber-500 hover:bg-amber-600' : 'bg-[#61e03b] hover:bg-[#52ce2f]'
                }`}
              ></div>
              <span className="text-[9px] font-bold text-slate-500 mt-1">{d.hour}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center gap-4 text-[10px] font-bold text-slate-600 mt-3 pt-2 border-t border-slate-100">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#61e03b]"></span> Fora de Pico
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-xs bg-amber-500"></span> Horário de Pico
          </span>
        </div>
      </div>

      {/* Solar Generation Simulator Card */}
      <div className="bg-sky-50 border-2 border-sky-300 rounded-2xl p-3.5 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sky-900">
            <Sun className="w-5 h-5 text-amber-500 fill-amber-300" />
            <span className="font-black text-xs uppercase">Simulador de Energia Solar</span>
          </div>
          <button
            onClick={() => setHasSolar(!hasSolar)}
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border transition-colors ${
              hasSolar ? 'bg-emerald-500 text-white border-emerald-600' : 'bg-white text-slate-600 border-slate-300'
            }`}
          >
            {hasSolar ? 'Ativo' : 'Simular'}
          </button>
        </div>

        {hasSolar && (
          <div className="bg-white/90 p-2.5 rounded-xl border border-sky-200 text-xs font-bold text-slate-700 flex flex-col gap-1">
            <div className="flex justify-between">
              <span>Geração estimada:</span>
              <span className="font-black text-emerald-600">+140 kWh/mês</span>
            </div>
            <div className="flex justify-between">
              <span>Economia financeira:</span>
              <span className="font-black text-emerald-600">R$ 119,00/mês</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
