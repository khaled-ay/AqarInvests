import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { HelpCircle, ChevronDown, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: t('faqQ1'),
      a: t('faqA1')
    },
    {
      q: t('faqQ2'),
      a: t('faqA2')
    },
    {
      q: t('faqQ3'),
      a: t('faqA3')
    },
    {
      q: t('faqQ4'),
      a: t('faqA4')
    },
    {
      q: lang === 'en' ? 'What documentations are required for listing?' : 'ما هي المستندات والبيانات المطلوبة لإدراج مشروع؟',
      a: lang === 'en' 
        ? 'Only basic project details (Title, total valuation, minimum investment ticket, location, yield %, and contact info). Official broker permits or ownership certificates can be shared directly with interested investors.'
        : 'تفاصيل أساسية فقط (اسم المشروع، التقييم الإجمالي، الحد الأدنى للحصة الاستثمارية، الموقع، العائد المتوقع، ووسائل التواصل). يمكن مشاركة التراخيص الرسمية مباشرة مع المستثمرين.'
    },
    {
      q: lang === 'en' ? 'Are there any platform commissions charged to investors?' : 'هل هناك أي عمولات تفرضها المنصة على المستثمرين؟',
      a: lang === 'en'
        ? 'Zero platform fees for investors. All deals and communications are conducted directly with the verified project owner or broker.'
        : 'صفر رسوم على المستثمرين. تتم كافة النقاشات والاتفاقات مباشرة مع المالك أو الوسيط المعتمد للمشروع.'
    }
  ];

  return (
    <section className="py-12 bg-slate-900/60 border-y border-slate-800/80 rounded-3xl p-6 sm:p-10 my-10">
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{t('faqTitle')}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            {t('faqTitle')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            {t('faqSubtitle')}
          </p>
        </div>

        {/* Accordion list */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div 
                key={idx}
                className="border border-slate-800 bg-slate-950 rounded-2xl overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-start hover:bg-slate-900/50 transition-colors"
                >
                  <span className="text-xs sm:text-sm font-bold text-slate-100 flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-lg bg-emerald-950 text-emerald-400 text-xs flex items-center justify-center flex-shrink-0 font-mono">
                      Q{idx + 1}
                    </span>
                    {faq.q}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-emerald-400' : ''}`} />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-300 border-t border-slate-900 leading-relaxed bg-slate-950/80">
                    <p className="pl-8 sm:pl-9 rtl:pr-8 rtl:sm:pr-9">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
