import React from 'react';
import { InvestmentProject } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, TrendingUp, DollarSign, Building, MessageCircle, Phone, ArrowUpRight, Star } from 'lucide-react';

interface ProjectCardProps {
  project: InvestmentProject;
  onSelect: (project: InvestmentProject) => void;
  isAdmin?: boolean;
  onStatusChange?: (id: string, status: 'approved' | 'rejected' | 'pending') => void;
  onToggleFeature?: (id: string, featured: boolean) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onSelect,
  isAdmin = false,
  onStatusChange,
  onToggleFeature
}) => {
  const { lang, t } = useLanguage();

  const title = project.title[lang] || project.title.en;
  const shortDesc = project.shortDescription[lang] || project.shortDescription.en;
  const address = project.location.address[lang] || project.location.address.en;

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

  const categoryLabels: Record<string, { en: string; ar: string }> = {
    residential: { en: 'Residential', ar: 'سكني' },
    commercial: { en: 'Commercial', ar: 'تجاري' },
    land: { en: 'Land / Plots', ar: 'أراضي' },
    hospitality: { en: 'Hospitality', ar: 'ضيافة' },
    industrial: { en: 'Industrial', ar: 'صناعي' },
    mixed_use: { en: 'Mixed-Use', ar: 'متعدد' }
  };

  const categoryName = categoryLabels[project.category]?.[lang] || project.category;

  const whatsappMessage = encodeURIComponent(
    lang === 'en'
      ? `Hello, I saw your project listing "${project.title.en}" on AqarInvest and I am interested in more investment details.`
      : `مرحباً، ألقيت نظرة على مشروعكم "${project.title.ar || project.title.en}" على منصة عقار إستثمار وأرغب في استلام المزيد من التفاصيل.`
  );

  const whatsappCleanNumber = project.contact.whatsapp.replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${whatsappCleanNumber}?text=${whatsappMessage}`;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:border-slate-700 transition-all flex flex-col group">
      
      {/* Image Header */}
      <div className="relative h-56 w-full overflow-hidden bg-slate-950">
        <img
          src={project.images[0] || 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80'}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>

        {/* Category Badge */}
        <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-emerald-400 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/30 flex items-center gap-1">
          <Building className="w-3.5 h-3.5" />
          <span>{categoryName}</span>
        </div>

        {/* Featured Badge */}
        {project.featured && (
          <div className="absolute top-3 right-3 bg-amber-500 text-slate-950 text-[11px] font-extrabold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
            <Star className="w-3 h-3 fill-slate-950" />
            <span>{t('featuredBadge')}</span>
          </div>
        )}

        {/* Price Tag Overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
          <div>
            <p className="text-[10px] uppercase font-bold tracking-wider text-slate-300">
              {t('priceLabel')}
            </p>
            <p className="text-xl font-extrabold text-white drop-shadow-md">
              {formattedPrice}
            </p>
          </div>
          
          <div className="bg-emerald-900/80 backdrop-blur-md text-emerald-300 px-2.5 py-1 rounded-lg border border-emerald-500/40 text-right">
            <p className="text-[9px] uppercase font-bold text-emerald-300/80">
              {t('expectedYieldLabel')}
            </p>
            <p className="text-xs font-bold flex items-center gap-1 text-emerald-200">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              <span>{project.expectedRoi}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        
        <div>
          {/* Location */}
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-2">
            <MapPin className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
            <span className="truncate">{project.location.city}, {project.location.country} — {address}</span>
          </div>

          {/* Title */}
          <h3 
            onClick={() => onSelect(project)}
            className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors line-clamp-1 cursor-pointer"
          >
            {title}
          </h3>

          {/* Short Description */}
          <p className="text-xs text-slate-400 line-clamp-2 mt-2 leading-relaxed">
            {shortDesc}
          </p>
        </div>

        {/* Investment Highlights Box */}
        <div className="bg-slate-950/60 rounded-xl p-3 border border-slate-800/80 grid grid-cols-2 gap-2 text-xs">
          <div>
            <span className="text-[10px] text-slate-400 block uppercase font-medium">
              {t('minInvestmentLabel')}
            </span>
            <span className="font-bold text-slate-200">{formattedMinInv}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block uppercase font-medium">
              {t('contactTypeLabel')}
            </span>
            <span className="font-bold text-slate-300 capitalize">
              {project.contact.type === 'owner' ? t('ownerOption').split('/')[0] : t('brokerOption')}
            </span>
          </div>
        </div>

        {/* Admin Approval Controls (if viewing in Admin mode) */}
        {isAdmin && onStatusChange && (
          <div className="p-3 bg-slate-950 rounded-xl border border-amber-500/30 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-300">
              <span>Status: <span className={`uppercase font-extrabold ${project.status === 'approved' ? 'text-emerald-400' : project.status === 'rejected' ? 'text-rose-400' : 'text-amber-400'}`}>{project.status}</span></span>
              {onToggleFeature && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFeature(project.id, !project.featured);
                  }}
                  className={`px-2 py-0.5 rounded text-[10px] font-bold border ${project.featured ? 'bg-amber-500/20 text-amber-300 border-amber-500' : 'bg-slate-800 text-slate-400 border-slate-700'}`}
                >
                  {project.featured ? t('unfeatureBtn') : t('featureBtn')}
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 pt-1">
              {project.status !== 'approved' && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onStatusChange(project.id, 'approved');
                  }}
                  className="flex-1 py-1.5 px-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-xs font-bold"
                >
                  {t('approveBtn')}
                </button>
              )}
              {project.status !== 'rejected' && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onStatusChange(project.id, 'rejected');
                  }}
                  className="flex-1 py-1.5 px-2 bg-rose-600/80 hover:bg-rose-600 text-white rounded text-xs font-bold"
                >
                  {t('rejectBtn')}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Actions Row */}
        <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
          
          {/* WhatsApp Direct Contact Button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors shadow-sm"
            title="Chat on WhatsApp"
          >
            <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
            <span>WhatsApp</span>
          </a>

          {/* Details Button */}
          <button
            onClick={() => onSelect(project)}
            className="flex items-center justify-center gap-1 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-bold border border-slate-700 transition-colors"
          >
            <span>{t('viewDetails')}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

        </div>

      </div>

    </div>
  );
};
