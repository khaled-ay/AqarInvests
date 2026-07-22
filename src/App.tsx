import React, { useState, useEffect } from 'react';
import { InvestmentProject } from './types';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

import { HomeView } from './views/HomeView';
import { BrowseView } from './views/BrowseView';
import { ProjectDetailView } from './views/ProjectDetailView';
import { ListProjectView } from './views/ListProjectView';
import { AdminView } from './views/AdminView';
import { AboutView } from './views/AboutView';
import { ContactView } from './views/ContactView';

export function AppContent() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<InvestmentProject | null>(null);
  const [selectedCityFilter, setSelectedCityFilter] = useState<string>('all');

  const handleSelectCity = (city: string) => {
    setSelectedCityFilter(city);
    setCurrentView('browse');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const [projects, setProjects] = useState<InvestmentProject[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/projects?admin=true');
      if (res.ok) {
        const data = await res.json();
        setProjects(data);
      }
    } catch (err) {
      console.error('Error fetching projects from API:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleSelectProject = (project: InvestmentProject) => {
    setSelectedProject(project);
    setCurrentView('project-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavChange = (view: string) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pendingCount = projects.filter(p => p.status === 'pending').length;

  const totalInvestmentValue = projects
    .filter(p => p.status === 'approved')
    .reduce((acc, curr) => acc + curr.price, 0);

  const stats = {
    total: projects.length,
    approved: projects.filter(p => p.status === 'approved').length,
    totalInvestmentValue
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Header Navigation */}
      <Navbar
        currentView={currentView}
        setCurrentView={handleNavChange}
        pendingCount={pendingCount}
      />

      {/* Main View Area */}
      <main className="flex-1">
        {loading && projects.length === 0 ? (
          <div className="min-h-[60vh] flex items-center justify-center">
            <div className="flex flex-col items-center gap-3">
              <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-xs font-bold text-slate-400">Loading Real Estate Portal...</span>
            </div>
          </div>
        ) : (
          <>
            {currentView === 'home' && (
              <HomeView
                projects={projects}
                stats={stats}
                onSelectProject={handleSelectProject}
                setCurrentView={handleNavChange}
                onFilterByCity={handleSelectCity}
              />
            )}

            {currentView === 'browse' && (
              <BrowseView
                projects={projects}
                onSelectProject={handleSelectProject}
                selectedCity={selectedCityFilter}
              />
            )}

            {currentView === 'project-detail' && selectedProject && (
              <ProjectDetailView
                project={selectedProject}
                onBack={() => setCurrentView('browse')}
              />
            )}

            {currentView === 'list-project' && (
              <ListProjectView
                onSuccess={() => {
                  fetchProjects();
                  setCurrentView('browse');
                }}
                onCancel={() => setCurrentView('home')}
              />
            )}

            {currentView === 'admin' && (
              <AdminView
                projects={projects}
                onRefresh={fetchProjects}
                onSelectProject={handleSelectProject}
              />
            )}

            {currentView === 'about' && (
              <AboutView setCurrentView={handleNavChange} />
            )}

            {currentView === 'contact' && (
              <ContactView />
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <Footer setCurrentView={handleNavChange} pendingCount={pendingCount} />

    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
