import React, { useState } from 'react';
import { InvestmentProject } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { 
  ArrowLeft, 
  MapPin, 
  TrendingUp, 
  Building, 
  Calendar, 
  Maximize2, 
  CheckCircle2, 
  MessageCircle, 
  PhoneCall, 
  Mail, 
  User, 
  Send, 
  ShieldCheck, 
  DollarSign, 
  ChevronRight, 
  ChevronLeft,
  Sparkles
} from 'lucide-react';

interface ProjectDetailViewProps {
  project: InvestmentProject;
  onBack: () => void;
}

export const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({
  project,
  onBack
}) => {
  const { lang, t } = useLanguage();
  const [selectedImgIndex, setSelectedImgIndex] = useState(0);
  const [inquirySent, setInquirySent] = useState(false);
  const [inquiryData, setInquiryData] = useState({ name: '', phone: '', email: '', message: '' });

  const title = project.title[lang] || project.title.en;
  const fullDesc = project.fullDescription[lang] || project.fullDescription.en;
  const address = project.location.address[lang] || project.location.address.en;
  const paymentPlan = project.specs.paymentPlan ? (project.specs.paymentPlan[lang] || project.specs.paymentPlan.en) : null;

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(project.price);

  const formattedMinInv = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(project.minInvestment);

  const whatsappMessage = encodeURIComponent(
    lang === 'en'
      ? `Hello ${project.contact.name}, I saw your project listing "${project.title.en}" on AqarInvest and I would like to receive the investment deck & details.`
      : `مرحباً ${project.contact.name}، أطلعت على مشروعكم "${project.title.ar || project.title.en}" على منصة عقار إستثمار وأرغب في استلام كافة التفاصيل والأوراق الاستثمارية.`
  );

  const whatsappCleanNumber = project.contact.whatsapp.replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${whatsappCleanNumber}?text=${whatsappMessage}`;

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySent(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Back Button & Category Breadcrumb */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 px-4 py-2 rounded-xl border border-slate-800 transition-colors"
        >
          <ArrowLeft className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
          <span>{t('backToProjects')}</span>
        </button>

        <span className="text-xs font-bold text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-500/30 uppercase">
          {project.category.replace('_', ' ')}
        </span>
      </div>

      {/* Main Grid: Gallery & Contact Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Gallery & Details (Col Span 2) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Main Gallery Display */}
          <div className="space-y-3">
            <div className="relative h-72 sm:h-96 md:h-[420px] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl">
              <img
                src={project.images[selectedImgIndex] || project.images[0]}
                alt={title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"></div>
              
              {/* Carousel Arrows */}
              {project.images.length > 1 && (
                <>
                  <button
                    onClick={() => setSelectedImgIndex(prev => (prev === 0 ? project.images.length - 1 : prev - 1))}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center border border-slate-700/80 backdrop-blur-md"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setSelectedImgIndex(prev => (prev === project.images.length - 1 ? 0 : prev + 1))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center border border-slate-700/80 backdrop-blur-md"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails Row */}
            {project.images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {project.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImgIndex(idx)}
                    className={`relative w-20 h-16 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                      selectedImgIndex === idx ? 'border-emerald-500 scale-105' : 'border-slate-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Title & Location Header */}
          <div className="space-y-3 bg-slate-900 p-6 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
              <MapPin className="w-4 h-4" />
              <span>{project.location.city}, {project.location.country} — {address}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug">
              {title}
            </h1>
          </div>

          {/* Key Financial Metrics Bar */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 p-6 rounded-2xl border border-slate-800 grid grid-cols-2 sm:grid-cols-3 gap-6">
            
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                {t('priceLabel')}
              </span>
              <span className="text-xl sm:text-2xl font-extrabold text-white">
                {formattedPrice}
              </span>
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                {t('minInvestmentLabel')}
              </span>
              <span className="text-xl sm:text-2xl font-extrabold text-emerald-400">
                {formattedMinInv}
              </span>
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                {t('expectedYieldLabel')}
              </span>
              <span className="text-xl sm:text-2xl font-extrabold text-amber-400 flex items-center gap-1">
                <TrendingUp className="w-5 h-5 text-amber-400" />
                <span>{project.expectedRoi}</span>
              </span>
            </div>

          </div>

          {/* Detailed Overview */}
          <div className="bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-4">
            <h2 className="text-lg font-bold text-white border-b border-slate-800 pb-3">
              {lang === 'en' ? 'Project Overview & Description' : 'تفاصيل ونظرة عامة على المشروع'}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
              {fullDesc}
            </p>
          </div>

          {/* Specifications Grid */}
          <div className="bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-6">
            <h2 className="text-lg font-bold text-white border-b border-slate-800 pb-3">
              {lang === 'en' ? 'Project Specifications & Investment Terms' : 'المواصفات الفنية وشروط الاستثمار'}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              
              {project.specs.totalArea && (
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                    {t('totalAreaLabel')}
                  </span>
                  <span className="font-bold text-slate-200 text-sm">{project.specs.totalArea}</span>
                </div>
              )}

              {project.specs.developerName && (
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                    {t('developerNameLabel')}
                  </span>
                  <span className="font-bold text-slate-200 text-sm">{project.specs.developerName}</span>
                </div>
              )}

              {project.specs.completionDate && (
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                    {t('completionDateLabel')}
                  </span>
                  <span className="font-bold text-slate-200 text-sm">{project.specs.completionDate}</span>
                </div>
              )}

              {project.specs.guaranteedYield && (
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                    {t('guaranteedYield')}
                  </span>
                  <span className="font-bold text-emerald-400 text-sm">{project.specs.guaranteedYield}</span>
                </div>
              )}

            </div>

            {paymentPlan && (
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">
                  {t('paymentPlan')}
                </span>
                <p className="text-xs text-slate-300 font-medium leading-relaxed">{paymentPlan}</p>
              </div>
            )}
          </div>

        </div>

        {/* Right Column: Direct Contact & Action Card (Col Span 1) */}
        <div className="space-y-6">
          
          {/* Owner / Broker Direct Contact Box */}
          <div className="bg-slate-900 border-2 border-emerald-500/40 rounded-3xl p-6 space-y-6 shadow-2xl relative sticky top-24">
            
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-950 text-emerald-400 border border-emerald-500/30 rounded-full text-[11px] font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'Verified Contact' : 'جهة اتصال معتمدة'}</span>
            </div>

            {/* Seller Info */}
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                {project.contact.type === 'owner' ? t('ownerOption') : t('brokerOption')}
              </span>
              <h3 className="text-xl font-extrabold text-white">
                {project.contact.name}
              </h3>
              {project.contact.companyName && (
                <p className="text-xs text-emerald-400 font-semibold">
                  {project.contact.companyName}
                </p>
              )}
            </div>

            {/* Direct Contact Action Buttons */}
            <div className="space-y-3 pt-2">
              
              {/* WhatsApp Button */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 py-4 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-2xl text-sm transition-all shadow-lg shadow-emerald-950/50 hover:scale-[1.02]"
              >
                <MessageCircle className="w-5 h-5 fill-white text-emerald-600" />
                <span>{t('whatsappContact')}</span>
              </a>

              {/* Call Direct Button */}
              <a
                href={`tel:${project.contact.phone.replace(/[^0-9+]/g, '')}`}
                className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 bg-slate-800 hover:bg-slate-750 text-slate-100 hover:text-white font-bold rounded-2xl text-xs border border-slate-700 transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                <span>{t('callContact')}: {project.contact.phone}</span>
              </a>

            </div>

            {/* Direct Email Inquiry Form */}
            <div className="pt-4 border-t border-slate-800 space-y-4">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                {t('sendEnquiry')}
              </h4>

              {inquirySent ? (
                <div className="p-4 bg-emerald-950/80 border border-emerald-500/40 rounded-xl text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                  <p className="text-xs font-bold text-white">{lang === 'en' ? 'Inquiry Sent Successfully!' : 'تم إرسال استفسارك بنجاح!'}</p>
                  <p className="text-[11px] text-slate-300">{lang === 'en' ? 'The project representative will contact you via phone/WhatsApp.' : 'سيقوم ممثل المشروع بالتواصل معك قريباً.'}</p>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-3">
                  <input
                    type="text"
                    required
                    placeholder={t('yourName')}
                    value={inquiryData.name}
                    onChange={(e) => setInquiryData({ ...inquiryData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                  <input
                    type="tel"
                    required
                    placeholder={t('phoneLabel')}
                    value={inquiryData.phone}
                    onChange={(e) => setInquiryData({ ...inquiryData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                  <textarea
                    rows={2}
                    placeholder={t('yourMessage')}
                    value={inquiryData.message}
                    onChange={(e) => setInquiryData({ ...inquiryData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 resize-none"
                  ></textarea>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl border border-slate-700 flex items-center justify-center gap-2 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{t('sendMessageBtn')}</span>
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
