import React, { useState } from 'react';
import { Appliance } from '../../types';
import { Zap, Plus, Trash2, Calculator, Info, CheckCircle2 } from 'lucide-react';

const INITIAL_APPLIANCES: Appliance[] = [
  { id: '1', name: 'Chuveiro Elétrico', defaultWatts: 5500, hoursPerDay: 0.5, daysPerMonth: 30, quantity: 1, category: 'banho' },
  { id: '2', name: 'Ar Condicionado (9000 BTU)', defaultWatts: 900, hoursPerDay: 8, daysPerMonth: 30, quantity: 1, category: 'climatizacao' },
  { id: '3', name: 'Geladeira Frost Free', defaultWatts: 150, hoursPerDay: 24, daysPerMonth: 30, quantity: 1, category: 'refrigeracao' },
  { id: '4', name: 'TV LED 50"', defaultWatts: 100, hoursPerDay: 5, daysPerMonth: 30, quantity: 1, category: 'eletronicos' },
  { id: '5', name: 'Lâmpada LED', defaultWatts: 9, hoursPerDay: 6, daysPerMonth: 30, quantity: 5, category: 'iluminacao' },
];

export const UsoEnergiaScreen: React.FC = () => {
  const [appliances, setAppliances] = useState<Appliance[]>(INITIAL_APPLIANCES);
  const [tariffRate, setTariffRate] = useState<number>(0.85); // R$/kWh
  const [newApplianceName, setNewApplianceName] = useState('');
  const [newApplianceWatts, setNewApplianceWatts] = useState(200);

  // Calculations
  const calculateKwhMonth = (app: Appliance) => {
    const watts = app.customWatts !== undefined ? app.customWatts : app.defaultWatts;
    return ((watts * app.hoursPerDay * app.daysPerMonth * app.quantity) / 1000);
  };

  const totalKwhMonth = appliances.reduce((sum, app) => sum + calculateKwhMonth(app), 0);
  const totalCostMonth = totalKwhMonth * tariffRate;
  const totalCo2Kg = totalKwhMonth * 0.085; // ~85g CO2 per kWh in Brazil grid

  const handleUpdate = (id: string, field: keyof Appliance, value: number) => {
    setAppliances((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleRemove = (id: string) => {
    setAppliances((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newApplianceName.trim()) return;
    const newApp: Appliance = {
      id: Date.now().toString(),
      name: newApplianceName.trim(),
      defaultWatts: newApplianceWatts,
      hoursPerDay: 2,
      daysPerMonth: 30,
      quantity: 1,
      category: 'eletronicos',
    };
    setAppliances((prev) => [...prev, newApp]);
    setNewApplianceName('');
  };

  return (
    <div className="w-full flex flex-col gap-4 p-4 select-none pb-8 max-w-md mx-auto">
      {/* Summary Card */}
      <div className="bg-gradient-to-br from-[#61e03b] to-[#3eb81a] border-2 border-[#0c6b37] rounded-3xl p-4 shadow-md text-[#07381c]">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Zap className="w-6 h-6 text-amber-900 fill-amber-400" />
            <span className="font-black text-sm uppercase">Consumo Mensal Estimado</span>
          </div>
          <span className="text-xs bg-white/80 font-bold px-2 py-0.5 rounded-full border border-[#0c6b37]">
            R$ {tariffRate.toFixed(2)} / kWh
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-1 bg-white/90 p-3 rounded-2xl border border-[#2b8813]">
          <div>
            <span className="text-[10px] font-bold text-slate-600 uppercase block">Custo Estimado</span>
            <span className="font-black text-xl text-[#0c6b37]">R$ {totalCostMonth.toFixed(2)}</span>
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-600 uppercase block">Energia Usada</span>
            <span className="font-black text-xl text-[#083c1e]">{totalKwhMonth.toFixed(1)} <span className="text-xs">kWh</span></span>
          </div>
        </div>

        <div className="mt-2 text-[11px] font-bold text-[#083c1e] flex items-center justify-between px-1">
          <span>🌱 Emissão de CO2: {totalCo2Kg.toFixed(1)} kg</span>
          <span>{appliances.length} aparelhos</span>
        </div>
      </div>

      {/* Appliance List */}
      <div className="flex flex-col gap-2.5">
        <h3 className="font-black text-sm text-[#0c6b37] uppercase flex items-center gap-1.5 px-1">
          <Calculator className="w-4 h-4" />
          <span>Aparelhos na sua casa</span>
        </h3>

        {appliances.map((app) => {
          const kwh = calculateKwhMonth(app);
          const cost = kwh * tariffRate;

          return (
            <div
              key={app.id}
              className="bg-white border-2 border-[#61e03b] rounded-2xl p-3 shadow-xs flex flex-col gap-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-black text-xs text-[#07381c]">{app.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black text-[#0c6b37] bg-[#eefbe8] px-2 py-0.5 rounded-md">
                    R$ {cost.toFixed(2)} ({kwh.toFixed(1)} kWh)
                  </span>
                  <button
                    onClick={() => handleRemove(app.id)}
                    className="text-slate-400 hover:text-red-500 p-1"
                    title="Remover"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Controls */}
              <div className="grid grid-cols-3 gap-2 text-[11px] font-bold text-slate-600 bg-slate-50 p-2 rounded-xl">
                <div>
                  <span className="block text-[9px] text-slate-400">Potência (W)</span>
                  <input
                    type="number"
                    value={app.customWatts !== undefined ? app.customWatts : app.defaultWatts}
                    onChange={(e) => handleUpdate(app.id, 'customWatts', Number(e.target.value))}
                    className="w-full bg-white border border-slate-200 rounded px-1.5 py-0.5 text-xs font-bold text-[#0c6b37]"
                  />
                </div>
                <div>
                  <span className="block text-[9px] text-slate-400">Horas/Dia</span>
                  <input
                    type="number"
                    step="0.5"
                    min="0"
                    max="24"
                    value={app.hoursPerDay}
                    onChange={(e) => handleUpdate(app.id, 'hoursPerDay', Number(e.target.value))}
                    className="w-full bg-white border border-slate-200 rounded px-1.5 py-0.5 text-xs font-bold text-[#0c6b37]"
                  />
                </div>
                <div>
                  <span className="block text-[9px] text-slate-400">Qtd</span>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={app.quantity}
                    onChange={(e) => handleUpdate(app.id, 'quantity', Number(e.target.value))}
                    className="w-full bg-white border border-slate-200 rounded px-1.5 py-0.5 text-xs font-bold text-[#0c6b37]"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Custom Appliance */}
      <form onSubmit={handleAddCustom} className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 flex gap-2 items-center">
        <input
          type="text"
          placeholder="Outro aparelho..."
          value={newApplianceName}
          onChange={(e) => setNewApplianceName(e.target.value)}
          className="flex-1 bg-white border border-emerald-300 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-700 outline-none"
        />
        <input
          type="number"
          placeholder="Watts"
          value={newApplianceWatts}
          onChange={(e) => setNewApplianceWatts(Number(e.target.value))}
          className="w-20 bg-white border border-emerald-300 rounded-xl px-2 py-1.5 text-xs font-bold text-slate-700 outline-none"
        />
        <button
          type="submit"
          className="eco-pill-btn px-3 py-1.5 text-xs flex items-center gap-1 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add</span>
        </button>
      </form>
    </div>
  );
};
