import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Building2, Globe, Shield, MessageCircle, Phone } from 'lucide-react';

interface FooterProps {
  setCurrentView: (view: string) => void;
  pendingCount?: number;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentView, pendingCount = 0 }) => {
  const { lang, setLang, t } = useLanguage();

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        
        {/* Col 1: Brand */}
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentView('home')}>
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
              <Building2 className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              {t('appName')}
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {lang === 'en'
              ? 'A simple, direct marketplace connecting real estate owners and brokers with investors without intermediaries.'
              : 'منصة مباشرة وبسيطة تربط ملاك العقارات والوسطاء مع المستثمرين مباشرة ودون تعقيدات.'}
          </p>
        </div>

        {/* Col 2: Quick Links */}
        <div>
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-4">
            {lang === 'en' ? 'Quick Navigation' : 'الوصول السريع'}
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <button onClick={() => setCurrentView('home')} className="hover:text-emerald-400 transition-colors">
                {t('home')}
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentView('browse')} className="hover:text-emerald-400 transition-colors">
                {t('browseProjects')}
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentView('list-project')} className="hover:text-emerald-400 transition-colors">
                {t('listProject')}
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentView('about')} className="hover:text-emerald-400 transition-colors">
                {t('aboutUs')}
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Portal Info */}
        <div>
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-4">
            {lang === 'en' ? 'Portal MVP Features' : 'مميزات المنصة'}
          </h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              {lang === 'en' ? 'Free Owner/Broker Listings' : 'إدراج مجاني للمشاريع'}
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              {lang === 'en' ? 'Direct WhatsApp Investor Contact' : 'تواصل مباشر عبر الواتساب'}
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              {lang === 'en' ? 'Admin Verification Workflow' : 'اعتماد ومراجعة الإدارة'}
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              {lang === 'en' ? 'Full Arabic & English Support' : 'دعم كامل للغتين العربية والإنجليزية'}
            </li>
          </ul>
        </div>

        {/* Col 4: Language & Admin */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
            {lang === 'en' ? 'System & Admin' : 'النظام والإدارة'}
          </h3>
          <div className="flex flex-col gap-2">
            <button
              onClick={() => setCurrentView('admin')}
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-amber-400/90 border border-slate-800 transition-colors w-fit relative"
            >
              <Shield className="w-4 h-4 text-amber-400" />
              <span>{t('adminPanel')}</span>
              {pendingCount > 0 && (
                <span className="px-1.5 py-0.5 text-[10px] font-extrabold bg-amber-500 text-slate-950 rounded-full animate-pulse">
                  {pendingCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-900 border border-slate-800 w-fit"
            >
              <Globe className="w-4 h-4 text-emerald-400" />
              <span>{lang === 'en' ? 'تصفح باللغة العربية' : 'Switch to English'}</span>
            </button>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <p>© {new Date().getFullYear()} {t('appName')} Real Estate MVP. All rights reserved.</p>
        <p>{lang === 'en' ? 'Designed for High-Yield Real Estate Projects' : 'منصة للمشاريع العقارية عالية العائد'}</p>
      </div>
    </footer>
  );
};
