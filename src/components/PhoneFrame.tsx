import React from 'react';
import { Wifi, Battery, Signal } from 'lucide-react';

interface PhoneFrameProps {
  children: React.ReactNode;
  isPhoneFrame: boolean;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({ children, isPhoneFrame }) => {
  const currentTime = '09:41';

  if (!isPhoneFrame) {
    return (
      <div className="w-full min-h-screen bg-[#ddf2ff] flex flex-col items-center justify-start py-4">
        <div className="w-full max-w-2xl bg-[#ddf2ff] min-h-[90vh] shadow-xl rounded-3xl border-4 border-[#0c6b37] overflow-hidden flex flex-col">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-slate-900 flex items-center justify-center p-2 sm:p-6 select-none">
      {/* Smartphone Outer Shell matching screenshots */}
      <div className="relative w-full max-w-[390px] h-[830px] bg-black rounded-[50px] p-[12px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] border-4 border-slate-800 flex flex-col">
        {/* Top Speaker / Camera Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-black rounded-b-2xl z-30 flex items-center justify-center gap-3">
          <div className="w-12 h-1.5 bg-slate-800 rounded-full"></div>
          <div className="w-3 h-3 bg-slate-900 rounded-full border border-slate-700"></div>
        </div>

        {/* Screen Bezel Box */}
        <div className="relative w-full h-full bg-[#ddf2ff] rounded-[38px] overflow-hidden flex flex-col pt-7 pb-4">
          {/* Status Bar */}
          <div className="w-full px-6 pt-1 flex items-center justify-between text-black text-[11px] font-bold z-20 shrink-0">
            <span>{currentTime}</span>
            <div className="flex items-center gap-1.5">
              <Signal className="w-3.5 h-3.5" />
              <Wifi className="w-3.5 h-3.5" />
              <Battery className="w-4 h-4" />
            </div>
          </div>

          {/* Scrollable Screen Content */}
          <div className="flex-1 w-full overflow-y-auto overflow-x-hidden flex flex-col">
            {children}
          </div>

          {/* Bottom Home Bar */}
          <div className="w-full flex justify-center pt-2 pb-1 shrink-0 z-20">
            <div className="w-32 h-1 bg-slate-800 rounded-full opacity-60"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
