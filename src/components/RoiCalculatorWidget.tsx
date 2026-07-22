import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Calculator, DollarSign, TrendingUp, Calendar, Zap, ShieldCheck } from 'lucide-react';

export const RoiCalculatorWidget: React.FC = () => {
  const { lang, t } = useLanguage();
  const [investment, setInvestment] = useState<number>(100000);
  const [roiRate, setRoiRate] = useState<number>(9.5);
  const [years, setYears] = useState<number>(5);

  const annualReturn = (investment * (roiRate / 100));
  const monthlyReturn = annualReturn / 12;
  const totalReturn = annualReturn * years;
  const totalValuationWithReturns = investment + totalReturn;

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden my-10">
      
      {/* Decorative Blur Effect */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 space-y-6">
        
        {/* Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-bold mb-1">
              <Calculator className="w-3.5 h-3.5" />
              <span>{t('roiCalcTitle')}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              {lang === 'ar' ? 'حاسبة العوائد والاستثمار العقاري' : 'Interactive Investor ROI Simulator'}
            </h2>
            <p className="text-xs text-slate-400">
              {t('roiCalcSubtitle')}
            </p>
          </div>

          <div className="bg-slate-950 px-4 py-2 rounded-2xl border border-slate-800 text-right rtl:text-left">
            <span className="block text-[10px] uppercase font-bold text-slate-400">
              {lang === 'ar' ? 'نمو رأس المال التقديري' : 'Projected 5-Yr Asset Value'}
            </span>
            <span className="text-lg font-extrabold text-emerald-400 font-mono">
              ${totalValuationWithReturns.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Sliders & Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Investment Slider */}
          <div className="space-y-2 bg-slate-950/60 p-4 rounded-2xl border border-slate-800/60">
            <div className="flex justify-between text-xs">
              <span className="font-bold text-slate-300">
                {lang === 'ar' ? 'مبلغ الاستثمار ($ USD)' : 'Investment Ticket ($ USD)'}
              </span>
              <span className="font-extrabold text-emerald-400 font-mono">
                ${investment.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min={10000}
              max={2000000}
              step={10000}
              value={investment}
              onChange={(e) => setInvestment(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>$10k</span>
              <span>$1M</span>
              <span>$2M</span>
            </div>
          </div>

          {/* ROI Rate Slider */}
          <div className="space-y-2 bg-slate-950/60 p-4 rounded-2xl border border-slate-800/60">
            <div className="flex justify-between text-xs">
              <span className="font-bold text-slate-300">
                {lang === 'ar' ? 'نسبة العائد السنوي (ROI %)' : 'Target Annual Yield (ROI %)'}
              </span>
              <span className="font-extrabold text-emerald-400 font-mono">
                {roiRate}% / yr
              </span>
            </div>
            <input
              type="range"
              min={4.0}
              max={18.0}
              step={0.5}
              value={roiRate}
              onChange={(e) => setRoiRate(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>4.0%</span>
              <span>10.0%</span>
              <span>18.0%</span>
            </div>
          </div>

          {/* Time Horizon Slider */}
          <div className="space-y-2 bg-slate-950/60 p-4 rounded-2xl border border-slate-800/60">
            <div className="flex justify-between text-xs">
              <span className="font-bold text-slate-300">
                {lang === 'ar' ? 'مدة الاستثمار (سنوات)' : 'Holding Horizon (Years)'}
              </span>
              <span className="font-extrabold text-emerald-400 font-mono">
                {years} {lang === 'ar' ? 'سنوات' : 'Years'}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>1 Yr</span>
              <span>5 Yrs</span>
              <span>10 Yrs</span>
            </div>
          </div>

        </div>

        {/* Computed Results Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          
          <div className="bg-emerald-950/40 border border-emerald-500/30 p-4 rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-900/80 text-emerald-400 flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-[11px] font-bold text-slate-400">
                {lang === 'ar' ? 'الدخل الشري الكاش' : 'Est. Monthly Cashflow'}
              </span>
              <span className="text-base font-extrabold text-white font-mono">
                ${Math.round(monthlyReturn).toLocaleString()}
              </span>
            </div>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/30 p-4 rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-900/80 text-emerald-400 flex items-center justify-center flex-shrink-0">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-[11px] font-bold text-slate-400">
                {lang === 'ar' ? 'الدخل السنوي الكاش' : 'Est. Annual Cashflow'}
              </span>
              <span className="text-base font-extrabold text-emerald-400 font-mono">
                ${Math.round(annualReturn).toLocaleString()}
              </span>
            </div>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/30 p-4 rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-900/80 text-emerald-400 flex items-center justify-center flex-shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-[11px] font-bold text-slate-400">
                {lang === 'ar' ? `إجمالي عوائد ${years} سنوات` : `Total ${years}-Year Cash Yield`}
              </span>
              <span className="text-base font-extrabold text-white font-mono">
                ${Math.round(totalReturn).toLocaleString()}
              </span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
