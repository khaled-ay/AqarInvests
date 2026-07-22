import React from 'react';
import { FilterState, ProjectCategory } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { Search, Filter, RotateCcw, Building, MapPin, DollarSign, ArrowUpDown } from 'lucide-react';

interface ProjectFiltersProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  cities: string[];
}

export const ProjectFilters: React.FC<ProjectFiltersProps> = ({
  filters,
  setFilters,
  cities
}) => {
  const { lang, t } = useLanguage();

  const handleReset = () => {
    setFilters({
      searchQuery: '',
      category: 'all',
      city: 'all',
      minPrice: 0,
      maxPrice: 10000000,
      minRoi: 0,
      sortBy: 'newest'
    });
  };

  const categories: { id: ProjectCategory | 'all'; labelKey: string }[] = [
    { id: 'all', labelKey: 'allCategories' },
    { id: 'residential', labelKey: 'residential' },
    { id: 'commercial', labelKey: 'commercial' },
    { id: 'land', labelKey: 'land' },
    { id: 'hospitality', labelKey: 'hospitality' },
    { id: 'industrial', labelKey: 'industrial' },
    { id: 'mixed_use', labelKey: 'mixed_use' }
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl mb-8 space-y-4">
      
      {/* Search Bar + Sort Row */}
      <div className="flex flex-col md:flex-row gap-3">
        
        {/* Keyword Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={filters.searchQuery}
            onChange={(e) => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
            placeholder={t('searchPlaceholder')}
            className="w-full pl-11 pr-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>

        {/* Sort By Dropdown */}
        <div className="w-full md:w-56 relative">
          <ArrowUpDown className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
          <select
            value={filters.sortBy}
            onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value as any }))}
            className="w-full pl-10 pr-8 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-semibold text-slate-200 focus:outline-none focus:border-emerald-500 appearance-none cursor-pointer"
          >
            <option value="newest">{t('newest')}</option>
            <option value="price_asc">{t('priceAsc')}</option>
            <option value="price_desc">{t('priceDesc')}</option>
            <option value="roi_desc">{t('roiDesc')}</option>
          </select>
        </div>

      </div>

      {/* Category Pills Row */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none pt-1">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilters(prev => ({ ...prev, category: cat.id }))}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
              filters.category === cat.id
                ? 'bg-emerald-600 text-white border-emerald-500 shadow-md shadow-emerald-900/30'
                : 'bg-slate-950/80 text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700'
            }`}
          >
            {t(cat.labelKey)}
          </button>
        ))}
      </div>

      {/* Dropdown Filters & Price Filter Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-2 border-t border-slate-800/60">
        
        {/* City Filter */}
        <div>
          <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            {t('cityLabel')}
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
            <select
              value={filters.city}
              onChange={(e) => setFilters(prev => ({ ...prev, city: e.target.value }))}
              className="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-emerald-500 cursor-pointer"
            >
              <option value="all">{t('allCities')}</option>
              {cities.map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Max Valuation Filter */}
        <div>
          <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            {t('maxPrice')}
          </label>
          <div className="relative">
            <DollarSign className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
            <select
              value={filters.maxPrice}
              onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
              className="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-emerald-500 cursor-pointer"
            >
              <option value="10000000">{lang === 'en' ? 'Any Price' : 'أي سعر'}</option>
              <option value="500000">Under $500,000</option>
              <option value="1000000">Under $1,000,000</option>
              <option value="2000000">Under $2,000,000</option>
            </select>
          </div>
        </div>

        {/* Clear Filters Button */}
        <div className="flex items-end">
          <button
            onClick={handleReset}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 rounded-xl text-xs font-bold transition-colors"
          >
            <RotateCcw className="w-4 h-4 text-slate-400" />
            <span>{t('clearFilters')}</span>
          </button>
        </div>

      </div>

    </div>
  );
};
