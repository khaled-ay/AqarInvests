import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Building, ArrowRight } from 'lucide-react';

interface CityExplorerProps {
  onSelectCity: (city: string) => void;
}

export const CityExplorer: React.FC<CityExplorerProps> = ({ onSelectCity }) => {
  const { lang, t } = useLanguage();

  const hubs = [
    {
      city: 'Dubai',
      country: 'UAE',
      nameAr: 'دبي',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80',
      badge: 'High Yield Tech & Luxury'
    },
    {
      city: 'Riyadh',
      country: 'Saudi Arabia',
      nameAr: 'الرياض',
      image: 'https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?auto=format&fit=crop&w=600&q=80',
      badge: 'Giga Projects & Commercial'
    },
    {
      city: 'Cairo',
      country: 'Egypt',
      nameAr: 'القاهرة',
      image: 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&w=600&q=80',
      badge: 'High Capital Appreciation'
    },
    {
      city: 'Jeddah',
      country: 'Saudi Arabia',
      nameAr: 'جدة',
      image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80',
      badge: 'Waterfront & Hospitality'
    }
  ];

  return (
    <div className="space-y-4 my-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2">
            <MapPin className="w-5 h-5 text-emerald-400" />
            <span>{lang === 'ar' ? 'استكشف حسب المدن والأسواق الرئيسية' : 'Explore Top Real Estate Hubs'}</span>
          </h2>
          <p className="text-xs text-slate-400">
            {lang === 'ar' ? 'اختر المدينة لاستعراض الفرص الاستثمارية الحصرية فيها' : 'Click on any city to browse tailored investment opportunities'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {hubs.map((hub) => (
          <div
            key={hub.city}
            onClick={() => onSelectCity(hub.city)}
            className="group relative h-40 rounded-2xl overflow-hidden border border-slate-800 cursor-pointer hover:border-emerald-500/60 transition-all shadow-lg hover:shadow-emerald-950/40"
          >
            <img 
              src={hub.image} 
              alt={hub.city} 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

            <div className="absolute bottom-3 left-3 right-3 space-y-1">
              <span className="inline-block px-2 py-0.5 bg-emerald-950/90 border border-emerald-500/40 text-[9px] font-bold text-emerald-300 rounded-md">
                {hub.badge}
              </span>
              <h3 className="text-base font-extrabold text-white flex items-center justify-between">
                <span>{lang === 'ar' ? hub.nameAr : hub.city}</span>
                <ArrowRight className={`w-4 h-4 text-emerald-400 group-hover:translate-x-1 transition-transform ${lang === 'ar' ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
              </h3>
              <span className="text-[10px] text-slate-400 block font-medium">
                {hub.country}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
