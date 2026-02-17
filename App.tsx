
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ProjectList from './components/ProjectList';
import ProjectDetails from './components/ProjectDetails';
import DonorList from './components/DonorList';
import AIService from './components/AIService';
import StaffManagement from './components/StaffManagement';
import { View, Project, Staff } from './types';
import { MOCK_PROJECTS, MOCK_DONORS, MOCK_STAFF } from './constants';
import { Bell, Search, Settings } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [staffList, setStaffList] = useState<Staff[]>(MOCK_STAFF);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const handleAddProject = (newProjectData: Omit<Project, 'id'>) => {
    const newProject: Project = {
      ...newProjectData,
      id: `p${projects.length + 1}`
    };
    setProjects(prev => [newProject, ...prev]);
  };

  const handleSelectProject = (id: string) => {
    setSelectedProjectId(id);
    setCurrentView('project-details');
  };

  const handleAddStaff = (newStaffData: Omit<Staff, 'id'>) => {
    const year = new Date().getFullYear();
    const id = `HSF-${year}-${String(staffList.length + 1).padStart(3, '0')}`;
    const newStaff: Staff = {
      ...newStaffData,
      id
    };
    setStaffList(prev => [newStaff, ...prev]);
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard projects={projects} donors={MOCK_DONORS} />;
      case 'projects':
        return <ProjectList projects={projects} onAddProject={handleAddProject} onSelectProject={handleSelectProject} />;
      case 'project-details':
        const selectedProject = projects.find(p => p.id === selectedProjectId);
        return selectedProject ? (
          <ProjectDetails project={selectedProject} onBack={() => setCurrentView('projects')} />
        ) : (
          <div className="p-10 text-center text-slate-500">Project not found.</div>
        );
      case 'donors':
        return <DonorList donors={MOCK_DONORS} />;
      case 'staff':
        return <StaffManagement staffList={staffList} onAddStaff={handleAddStaff} />;
      case 'ai-assistant':
        return <AIService projects={projects} donors={MOCK_DONORS} />;
      case 'beneficiaries':
        return (
          <div className="flex items-center justify-center h-96 flex-col">
             <div className="bg-slate-100 p-8 rounded-full mb-4">
                <Search size={48} className="text-slate-400" />
             </div>
             <h2 className="text-xl font-bold text-slate-700">Beneficiary Module</h2>
             <p className="text-slate-500">Records are available in the database view.</p>
          </div>
        );
      default:
        return <Dashboard projects={projects} donors={MOCK_DONORS} />;
    }
  };

  return (
    <div className="min-h-screen flex">
      <Sidebar currentView={currentView === 'project-details' ? 'projects' : currentView} onViewChange={(v) => {
        setCurrentView(v);
        setSelectedProjectId(null);
      }} />
      
      <main className="flex-1 ml-64 p-8 bg-slate-50 min-h-screen">
        <header className="flex justify-between items-center mb-10 sticky top-0 bg-slate-50/80 backdrop-blur-md z-40 py-2">
          <div>
            <h2 className="text-sm font-semibold text-emerald-600 uppercase tracking-widest mb-1">
              Halima Sa'adiya Foundation
            </h2>
            <h1 className="text-3xl font-bold text-slate-900 capitalize heading-font">
              {currentView === 'project-details' ? 'Project Insight' : currentView.replace('-', ' ')}
            </h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Quick search..."
                className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-sm w-64"
              />
            </div>
            <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-500 hover:text-emerald-600 transition-colors shadow-sm relative">
              <Bell size={20} />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-500 hover:text-emerald-600 transition-colors shadow-sm">
              <Settings size={20} />
            </button>
          </div>
        </header>

        <div className="animate-in fade-in slide-in-from-top-4 duration-500">
          {renderView()}
        </div>
      </main>

      {/* Quick Actions FAB */}
      <div className="fixed bottom-8 right-8 flex flex-col space-y-3">
        <button 
          onClick={() => currentView === 'staff' ? setCurrentView('staff') : setCurrentView('projects')}
          className="w-14 h-14 bg-emerald-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-emerald-700 hover:scale-110 transition-all active:scale-95 group relative"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
          <span className="absolute right-16 bg-slate-800 text-white px-3 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            {currentView === 'staff' ? 'Add Staff' : 'Add Project'}
          </span>
        </button>
      </div>
    </div>
  );
};

export default App;
