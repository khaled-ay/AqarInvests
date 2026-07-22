import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Building2, ShieldCheck, Zap, Users, MessageCircle, ArrowRight } from 'lucide-react';

interface AboutViewProps {
  setCurrentView: (view: string) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ setCurrentView }) => {
  const { lang, t } = useLanguage();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Title */}
      <div className="text-center space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          {t('aboutTitle')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto">
          {lang === 'en'
            ? 'A streamlined MVP platform designed to facilitate direct real estate investment deals across the region.'
            : 'منصة استثمارية عقارية مبسطة مخصصة لربط المطورين بالمستثمرين بشكل مباشر.'}
        </p>
      </div>

      {/* Narrative Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-12 space-y-6 text-slate-300 leading-relaxed text-sm">
        <p>{t('aboutP1')}</p>
        <p>{t('aboutP2')}</p>
      </div>

      {/* Core MVP Value Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-950 text-emerald-400 flex items-center justify-center">
            <Zap className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">
            {lang === 'en' ? 'Zero Friction' : 'سهولة واستجابة سريعة'}
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            {lang === 'en'
              ? 'No complex user logins, passwords, or multi-step subscriptions. Simple forms and instant contact.'
              : 'بدون اشتراكات معقدة أو حسابات مستخدمين طوال اليوم. نموذج إضافة مبسط وتواصل فوري.'}
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-amber-950 text-amber-400 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">
            {lang === 'en' ? 'Admin Verified' : 'مراجعة وتأكيد المالك'}
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            {lang === 'en'
              ? 'Every submitted listing is manually reviewed by the site administrator before going public.'
              : 'يتم فحص ومراجعة كافة البيانات من قبل الإدارة قبل اعتماد عرضها للعموم.'}
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-teal-950 text-teal-400 flex items-center justify-center">
            <MessageCircle className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">
            {lang === 'en' ? 'WhatsApp Direct' : 'تواصل الواتساب المباشر'}
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            {lang === 'en'
              ? 'Investors click to open pre-filled WhatsApp conversations directly with project representatives.'
              : 'ينقل زر الواتساب المستثمر مباشرة لمحادثة ممثل المشروع مع رسالة مسبقة التجهيز.'}
          </p>
        </div>

      </div>

      {/* CTA */}
      <div className="text-center pt-4">
        <button
          onClick={() => setCurrentView('browse')}
          className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm rounded-xl shadow-lg transition-colors inline-flex items-center gap-2"
        >
          <span>{t('browseProjects')}</span>
          <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
        </button>
      </div>

    </div>
  );
};
