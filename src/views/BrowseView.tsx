import React, { useState, useMemo } from 'react';
import { InvestmentProject, FilterState } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectFilters } from '../components/ProjectFilters';
import { Building2, SearchX } from 'lucide-react';

interface BrowseViewProps {
  projects: InvestmentProject[];
  onSelectProject: (project: InvestmentProject) => void;
  selectedCity?: string;
}

export const BrowseView: React.FC<BrowseViewProps> = ({
  projects,
  onSelectProject,
  selectedCity
}) => {
  const { lang, t } = useLanguage();

  const approvedProjects = useMemo(() => {
    return projects.filter(p => p.status === 'approved');
  }, [projects]);

  const cities = useMemo(() => {
    const list = new Set<string>();
    approvedProjects.forEach(p => list.add(p.location.city));
    return Array.from(list);
  }, [approvedProjects]);

  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    category: 'all',
    city: selectedCity || 'all',
    minPrice: 0,
    maxPrice: 10000000,
    minRoi: 0,
    sortBy: 'newest'
  });

  const filteredProjects = useMemo(() => {
    let result = [...approvedProjects];

    // Category
    if (filters.category !== 'all') {
      result = result.filter(p => p.category === filters.category);
    }

    // City
    if (filters.city !== 'all') {
      result = result.filter(p => p.location.city.toLowerCase() === filters.city.toLowerCase());
    }

    // Max Price
    if (filters.maxPrice < 10000000) {
      result = result.filter(p => p.price <= filters.maxPrice);
    }

    // Search
    if (filters.searchQuery.trim() !== '') {
      const q = filters.searchQuery.toLowerCase().trim();
      result = result.filter(p =>
        p.title.en.toLowerCase().includes(q) ||
        p.title.ar.toLowerCase().includes(q) ||
        p.shortDescription.en.toLowerCase().includes(q) ||
        p.shortDescription.ar.toLowerCase().includes(q) ||
        p.location.city.toLowerCase().includes(q) ||
        p.location.country.toLowerCase().includes(q)
      );
    }

    // Sorting
    if (filters.sortBy === 'price_asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (filters.sortBy === 'price_desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (filters.sortBy === 'roi_desc') {
      const getRoiNum = (str: string) => {
        const match = str.match(/(\d+(\.\d+)?)/);
        return match ? parseFloat(match[0]) : 0;
      };
      result.sort((a, b) => getRoiNum(b.expectedRoi) - getRoiNum(a.expectedRoi));
    } else {
      // Newest
      result.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
    }

    return result;
  }, [approvedProjects, filters]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Title */}
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          {t('browseProjects')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          {lang === 'en'
            ? 'Explore active investment projects with direct owner & broker contact info.'
            : 'تصفح كافة المشاريع العقارية والاستثمارية المتاحة مع تواصل مباشر عبر الواتساب.'}
        </p>
      </div>

      {/* Filter Component */}
      <ProjectFilters
        filters={filters}
        setFilters={setFilters}
        cities={cities}
      />

      {/* Results Count Bar */}
      <div className="flex items-center justify-between text-xs font-bold text-slate-400 pb-2 border-b border-slate-800">
        <span>
          {filteredProjects.length} {t('resultsFound')}
        </span>
        {filters.category !== 'all' && (
          <span className="text-emerald-400 capitalize">
            {filters.category.replace('_', ' ')}
          </span>
        )}
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-4 max-w-md mx-auto my-12">
          <div className="w-16 h-16 rounded-2xl bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
            <SearchX className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-white">
            {t('noProjectsFound')}
          </h3>
          <p className="text-xs text-slate-400">
            {lang === 'en'
              ? 'Try adjusting your search terms or clearing selected category filters.'
              : 'جرب تغيير كلمات البحث أو إعادة ضبط خيارات التصفية.'}
          </p>
          <button
            onClick={() => setFilters({
              searchQuery: '',
              category: 'all',
              city: 'all',
              minPrice: 0,
              maxPrice: 10000000,
              minRoi: 0,
              sortBy: 'newest'
            })}
            className="px-4 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl hover:bg-emerald-500 transition-colors"
          >
            {t('clearFilters')}
          </button>
        </div>
      )}

    </div>
  );
};
