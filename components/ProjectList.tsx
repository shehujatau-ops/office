
import React, { useState } from 'react';
import { Project, ProjectStatus } from '../types';
import { Plus, Calendar, Target, ArrowRight } from 'lucide-react';
import ProjectModal from './ProjectModal';

interface ProjectListProps {
  projects: Project[];
  onAddProject: (project: Omit<Project, 'id'>) => void;
  onSelectProject: (id: string) => void;
}

const ProjectList: React.FC<ProjectListProps> = ({ projects, onAddProject, onSelectProject }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getStatusColor = (status: ProjectStatus) => {
    switch (status) {
      case ProjectStatus.ACTIVE: return 'bg-emerald-100 text-emerald-700';
      case ProjectStatus.PLANNING: return 'bg-blue-100 text-blue-700';
      case ProjectStatus.COMPLETED: return 'bg-purple-100 text-purple-700';
      case ProjectStatus.ON_HOLD: return 'bg-amber-100 text-amber-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Projects Portfolio</h2>
          <p className="text-slate-500">Managing our initiatives and impact.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl transition-all shadow-md active:scale-95"
        >
          <Plus size={20} />
          <span className="font-semibold">New Project</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <div 
            key={project.id} 
            onClick={() => onSelectProject(project.id)}
            className="group cursor-pointer bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-emerald-100 transition-all duration-300"
          >
            <div className="flex justify-between items-start mb-4">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(project.status)}`}>
                {project.status}
              </span>
              <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">ID: {project.id}</span>
            </div>
            
            <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-emerald-700 transition-colors">{project.title}</h3>
            <p className="text-slate-600 text-sm mb-6 line-clamp-2">{project.description}</p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm text-slate-500">
                <Target size={16} className="mr-2 text-emerald-500" />
                <span>Target: {project.beneficiariesCount.toLocaleString()} Beneficiaries</span>
              </div>
              <div className="flex items-center text-sm text-slate-500">
                <Calendar size={16} className="mr-2 text-emerald-500" />
                <span>Started: {new Date(project.startDate).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-500 uppercase">Budget Utilization</span>
                <span className="text-slate-800">${project.spent.toLocaleString()} / ${project.budget.toLocaleString()}</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-emerald-500 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${Math.min((project.spent / project.budget) * 100, 100)}%` }}
                ></div>
              </div>
            </div>

            <div className="flex items-center text-emerald-600 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
              <span>View Details</span>
              <ArrowRight size={16} className="ml-1" />
            </div>
          </div>
        ))}
      </div>

      <ProjectModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={onAddProject}
      />
    </div>
  );
};

export default ProjectList;
