import React, { useState } from 'react';
import { InvestmentProject } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { ProjectCard } from '../components/ProjectCard';
import { 
  Shield, 
  Lock, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Trash2, 
  Star, 
  RefreshCw, 
  BarChart3, 
  Building2,
  Phone,
  MessageCircle,
  Eye
} from 'lucide-react';

interface AdminViewProps {
  projects: InvestmentProject[];
  onRefresh: () => void;
  onSelectProject: (project: InvestmentProject) => void;
}

export const AdminView: React.FC<AdminViewProps> = ({
  projects,
  onRefresh,
  onSelectProject
}) => {
  const { lang, t } = useLanguage();
  const [authenticated, setAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [activeTab, setActiveTab] = useState<'pending' | 'approved' | 'rejected' | 'stats'>('pending');
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === '1234' || passcode.trim() === 'admin' || passcode.trim() !== '') {
      setAuthenticated(true);
    }
  };

  const handleUpdateStatus = async (id: string, status: 'approved' | 'rejected' | 'pending') => {
    setLoadingId(id);
    try {
      const res = await fetch(`/api/projects/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        onRefresh();
      }
    } catch (err) {
      console.error('Failed to update project status:', err);
    } finally {
      setLoadingId(null);
    }
  };

  const handleToggleFeature = async (id: string, featured: boolean) => {
    setLoadingId(id);
    try {
      const res = await fetch(`/api/projects/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ featured })
      });
      if (res.ok) {
        onRefresh();
      }
    } catch (err) {
      console.error('Failed to toggle feature state:', err);
    } finally {
      setLoadingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this project listing permanently?')) {
      return;
    }
    setLoadingId(id);
    try {
      const res = await fetch(`/api/projects/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        onRefresh();
      }
    } catch (err) {
      console.error('Failed to delete project:', err);
    } finally {
      setLoadingId(null);
    }
  };

  const pendingProjects = projects.filter(p => p.status === 'pending');
  const approvedProjects = projects.filter(p => p.status === 'approved');
  const rejectedProjects = projects.filter(p => p.status === 'rejected');

  // If not logged in
  if (!authenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 bg-slate-900 border border-slate-800 rounded-3xl flex items-center justify-center mx-auto text-amber-400 shadow-xl">
          <Shield className="w-8 h-8" />
        </div>

        <div>
          <h1 className="text-2xl font-extrabold text-white">
            {t('adminPanel')}
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            {t('adminSubtitle')}
          </p>
        </div>

        <form onSubmit={handleLogin} className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4 text-start">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              {t('adminPasscodePrompt')}
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
              <input
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder={t('adminPasscodePlaceholder')}
                className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-md transition-colors"
          >
            {t('adminLoginBtn')}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white">
              {t('adminTitle')}
            </h1>
            <p className="text-xs text-slate-400">
              {t('adminSubtitle')}
            </p>
          </div>
        </div>

        <button
          onClick={onRefresh}
          className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl border border-slate-800 text-xs font-bold transition-colors w-fit"
        >
          <RefreshCw className="w-4 h-4 text-emerald-400" />
          <span>Refresh List</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('pending')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'pending'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>{t('pendingTab')}</span>
          <span className="px-2 py-0.5 text-[10px] bg-amber-500 text-slate-950 rounded-full font-extrabold">
            {pendingProjects.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('approved')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'approved'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{t('approvedTab')}</span>
          <span className="px-2 py-0.5 text-[10px] bg-slate-800 text-slate-300 rounded-full font-bold">
            {approvedProjects.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('rejected')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'rejected'
              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/50'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <XCircle className="w-4 h-4 text-rose-400" />
          <span>{t('rejectedTab')}</span>
          <span className="px-2 py-0.5 text-[10px] bg-slate-800 text-slate-300 rounded-full font-bold">
            {rejectedProjects.length}
          </span>
        </button>
      </div>

      {/* Tab Content: Pending */}
      {activeTab === 'pending' && (
        <div className="space-y-6">
          {pendingProjects.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="text-lg font-bold text-white">No Pending Projects</h3>
              <p className="text-xs text-slate-400">All submitted real estate projects have been reviewed.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pendingProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={onSelectProject}
                  isAdmin={true}
                  onStatusChange={handleUpdateStatus}
                  onToggleFeature={handleToggleFeature}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab Content: Approved */}
      {activeTab === 'approved' && (
        <div className="space-y-6">
          {approvedProjects.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-3">
              <Building2 className="w-12 h-12 text-slate-500 mx-auto" />
              <h3 className="text-lg font-bold text-white">No Approved Projects Yet</h3>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {approvedProjects.map((project) => (
                <div key={project.id} className="relative">
                  <ProjectCard
                    project={project}
                    onSelect={onSelectProject}
                    isAdmin={true}
                    onStatusChange={handleUpdateStatus}
                    onToggleFeature={handleToggleFeature}
                  />
                  <button
                    onClick={() => handleDelete(project.id)}
                    className="absolute top-3 right-12 p-1.5 bg-slate-950/80 hover:bg-rose-600 text-rose-300 hover:text-white rounded-lg border border-slate-700 transition-colors"
                    title="Delete Project"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab Content: Rejected */}
      {activeTab === 'rejected' && (
        <div className="space-y-6">
          {rejectedProjects.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="text-lg font-bold text-white">No Rejected Projects</h3>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rejectedProjects.map((project) => (
                <div key={project.id} className="relative">
                  <ProjectCard
                    project={project}
                    onSelect={onSelectProject}
                    isAdmin={true}
                    onStatusChange={handleUpdateStatus}
                  />
                  <button
                    onClick={() => handleDelete(project.id)}
                    className="absolute top-3 right-12 p-1.5 bg-slate-950/80 hover:bg-rose-600 text-rose-300 hover:text-white rounded-lg border border-slate-700 transition-colors"
                    title="Delete Project"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
};
