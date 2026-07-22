import React from 'react';
import { InvestmentProject } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { ProjectCard } from '../components/ProjectCard';
import { CityExplorer } from '../components/CityExplorer';
import { RoiCalculatorWidget } from '../components/RoiCalculatorWidget';
import { FaqSection } from '../components/FaqSection';
import { 
  Building2, 
  TrendingUp, 
  ShieldCheck, 
  ArrowRight, 
  PlusCircle, 
  Users, 
  DollarSign, 
  Sparkles,
  PhoneCall,
  MessageCircle,
  Briefcase
} from 'lucide-react';

interface HomeViewProps {
  projects: InvestmentProject[];
  stats: {
    total: number;
    approved: number;
    totalInvestmentValue: number;
  };
  onSelectProject: (project: InvestmentProject) => void;
  setCurrentView: (view: string) => void;
  onFilterByCity?: (city: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  projects,
  stats,
  onSelectProject,
  setCurrentView,
  onFilterByCity
}) => {
  const { lang, t } = useLanguage();

  const featuredProjects = projects.filter(p => p.featured && p.status === 'approved').slice(0, 3);
  const recentProjects = projects.filter(p => p.status === 'approved').slice(0, 6);

  const displayFeatured = featuredProjects.length > 0 ? featuredProjects : recentProjects.slice(0, 3);

  const formattedPortfolioValue = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(stats.totalInvestmentValue || 6470000);

  const handleCitySelect = (city: string) => {
    if (onFilterByCity) {
      onFilterByCity(city);
    }
    setCurrentView('browse');
  };

  return (
    <div className="space-y-16 pb-16">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 border-b border-slate-800/80 pt-16 pb-24 px-4 sm:px-6 lg:px-8">
        {/* Background Image with Dark Opacity Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50 scale-105 transition-transform duration-1000"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1920&q=80')` }}
        />
        
        {/* Radial Dark Gradient Overlays for Depth and Contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-950/80 to-slate-950" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        
        <div className="max-w-5xl mx-auto text-center space-y-6 sm:space-y-8 relative z-10">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-950/90 text-emerald-400 border border-emerald-500/40 text-xs sm:text-sm font-bold shadow-xl backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>{lang === 'en' ? 'Direct Real Estate Deal Sourcing' : 'استثمار عقاري مباشر بدون وسطاء'}</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] drop-shadow-md">
            {t('heroTitle')}
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-normal">
            {t('heroSubtitle')}
          </p>

          {/* Call To Actions */}
          <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto">
            <button
              onClick={() => setCurrentView('browse')}
              className="w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-xl shadow-xl shadow-emerald-950/60 flex items-center justify-center gap-2.5 text-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>{t('browseAllProjects')}</span>
              <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>

            <button
              onClick={() => setCurrentView('list-project')}
              className="w-full sm:w-auto px-8 py-4 bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white font-bold rounded-xl border border-slate-700/80 backdrop-blur-md flex items-center justify-center gap-2.5 text-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <PlusCircle className="w-4 h-4 text-emerald-400" />
              <span>{t('submitProjectFree')}</span>
            </button>
          </div>

        </div>
      </section>

      {/* Key Metrics Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl grid grid-cols-2 lg:grid-cols-4 gap-6 text-center divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
          
          <div className="pt-2 lg:pt-0">
            <p className="text-2xl sm:text-3xl font-extrabold text-white">{stats.approved || 6}</p>
            <p className="text-xs font-semibold text-slate-400 mt-1">{t('statProjects')}</p>
          </div>

          <div className="pt-4 sm:pt-2 lg:pt-0">
            <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400">{formattedPortfolioValue}</p>
            <p className="text-xs font-semibold text-slate-400 mt-1">{t('statVolume')}</p>
          </div>

          <div className="pt-4 lg:pt-0">
            <p className="text-2xl sm:text-3xl font-extrabold text-amber-400">8.2% - 15.0%</p>
            <p className="text-xs font-semibold text-slate-400 mt-1">{t('statYield')}</p>
          </div>

          <div className="pt-4 lg:pt-0">
            <p className="text-2xl sm:text-3xl font-extrabold text-white flex items-center justify-center gap-1">
              <MessageCircle className="w-6 h-6 text-emerald-400 fill-emerald-400" />
              <span>WhatsApp</span>
            </p>
            <p className="text-xs font-semibold text-slate-400 mt-1">{t('statVerified')}</p>
          </div>

        </div>
      </section>

      {/* Top Real Estate Hubs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CityExplorer onSelectCity={handleCitySelect} />
      </section>

      {/* Featured Projects Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {lang === 'en' ? 'Featured Real Estate Projects' : 'المشاريع الاستثمارية المميزة'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {lang === 'en' ? 'Handpicked high-yield commercial, residential, and development opportunities.' : 'فرص استثمارية تم اختيارها بعناية بعوائد تجارية وسكنية عالية.'}
            </p>
          </div>

          <button
            onClick={() => setCurrentView('browse')}
            className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            <span>{t('browseAllProjects')}</span>
            <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayFeatured.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </section>

      {/* Investor Yield Simulator Widget */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RoiCalculatorWidget />
      </section>

      {/* How It Works - Simple 3 Steps */}
      <section className="bg-slate-900/60 border-y border-slate-800 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              {lang === 'en' ? 'How AqarInvest Works' : 'كيف تعمل المنصة'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              {lang === 'en' ? 'Designed for maximum simplicity and zero friction.' : 'مصممة للتبسيط التام وبدون أي اشتراكات معقدة.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Step 1 */}
            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-bold text-xl">
                1
              </div>
              <h3 className="text-lg font-bold text-white">
                {lang === 'en' ? 'Submit or Browse' : 'أضف مشروعك أو تصفح'}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {lang === 'en'
                  ? 'Owners and brokers submit project details and images for free. Investors browse verified listings with transparent ROI yield figures.'
                  : 'يقوم الملاك والوسطاء بإضافة بيانات وصور المشروع مجاناً. يتصفح المستثمرون العروض مع تفاصيل العوائد المالي بوضوح.'}
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-950 text-amber-400 border border-amber-500/30 flex items-center justify-center font-bold text-xl">
                2
              </div>
              <h3 className="text-lg font-bold text-white">
                {lang === 'en' ? 'Admin Review & Approval' : 'المراجعة والاعتماد'}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {lang === 'en'
                  ? 'Our admin team reviews submissions to ensure complete details and legitimate seller contacts before making the listing live.'
                  : 'يقوم فريق الإدارة بمراجعة الطلبات للتأكد من اكتمال البيانات وجدية المالك قبل نشر المشروع للعموم.'}
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-teal-950 text-teal-400 border border-teal-500/30 flex items-center justify-center font-bold text-xl">
                3
              </div>
              <h3 className="text-lg font-bold text-white">
                {lang === 'en' ? 'Direct Investor Contact' : 'التواصل المباشر مع المالك'}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {lang === 'en'
                  ? 'Investors click WhatsApp or Call to chat directly with the project owner or broker. No middleman fees or platform commission.'
                  : 'ينقر المستثمر على رابط الواتساب أو الاتصال للحديث مباشرة مع المالك أو الوسيط بدون أي رسوم خفية.'}
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FaqSection />
      </section>

      {/* Call To Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-900 via-slate-900 to-slate-900 border border-emerald-500/30 rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-3 text-center md:text-start">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {lang === 'en' ? 'Have a Real Estate Project to List?' : 'هل لديك مشروع عقاري تسعى لترويجه؟'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              {lang === 'en'
                ? 'Join top developers and brokers showcasing high-value projects to investors across the MENA region. 100% free submission.'
                : 'انضم لأبرز المطورين والوسطاء الذين يعرضون مشاريعهم أمام المستثمرين مجاناً وبكل سهولة.'}
            </p>
          </div>

          <button
            onClick={() => setCurrentView('list-project')}
            className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-2xl shadow-lg flex items-center gap-2 text-sm whitespace-nowrap transition-all hover:scale-105"
          >
            <PlusCircle className="w-5 h-5" />
            <span>{t('listProject')}</span>
          </button>
        </div>
      </section>

    </div>
  );
};
