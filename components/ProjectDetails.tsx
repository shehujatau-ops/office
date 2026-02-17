
import React, { useState, useEffect } from 'react';
import { Project, ProjectStatus } from '../types';
import { ArrowLeft, DollarSign, Users, Target, Calendar, CheckCircle, Clock, Sparkles, Loader2, BarChart3 } from 'lucide-react';
import { analyzeProjectImpact } from '../services/geminiService';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface ProjectDetailsProps {
  project: Project;
  onBack: () => void;
}

const ProjectDetails: React.FC<ProjectDetailsProps> = ({ project, onBack }) => {
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [loadingAnalysis, setLoadingAnalysis] = useState(false);

  const getStatusIcon = (status: ProjectStatus) => {
    switch (status) {
      case ProjectStatus.COMPLETED: return <CheckCircle className="text-emerald-500" />;
      case ProjectStatus.ACTIVE: return <Clock className="text-blue-500 animate-pulse" />;
      default: return <Target className="text-slate-400" />;
    }
  };

  const fetchAnalysis = async () => {
    setLoadingAnalysis(true);
    const analysis = await analyzeProjectImpact(project);
    setAiAnalysis(analysis);
    setLoadingAnalysis(false);
  };

  useEffect(() => {
    fetchAnalysis();
  }, [project.id]);

  const financialData = [
    { name: 'Spent', value: project.spent },
    { name: 'Remaining', value: Math.max(0, project.budget - project.spent) },
  ];
  const COLORS = ['#10b981', '#e2e8f0'];

  const utilizationRate = (project.spent / project.budget) * 100;
  const costPerBeneficiary = project.beneficiariesCount > 0 ? (project.spent / project.beneficiariesCount).toFixed(2) : 0;

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-20">
      <button 
        onClick={onBack}
        className="flex items-center text-slate-500 hover:text-emerald-600 transition-colors font-medium group"
      >
        <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
        Back to Projects
      </button>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-widest border border-emerald-100">
              Project ID: {project.id}
            </span>
            <div className="flex items-center space-x-2 text-slate-500 text-sm">
              {getStatusIcon(project.status)}
              <span className="font-semibold">{project.status}</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-slate-900 heading-font">{project.title}</h1>
        </div>
        <div className="flex items-center space-x-3">
          <button className="px-6 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 font-bold hover:bg-slate-50 shadow-sm transition-all">
            Edit Details
          </button>
          <button className="px-6 py-2.5 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 shadow-md transition-all active:scale-95">
            Update Progress
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-4">
              <DollarSign size={24} />
            </div>
            <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Total Budget</p>
            <h2 className="text-3xl font-black text-slate-900 mt-1">${project.budget.toLocaleString()}</h2>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between text-xs">
            <span className="text-slate-400">Target Funds</span>
            <span className="text-emerald-600 font-bold">+100% Secured</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-4">
              <BarChart3 size={24} />
            </div>
            <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Amount Spent</p>
            <h2 className="text-3xl font-black text-slate-900 mt-1">${project.spent.toLocaleString()}</h2>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-50">
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-slate-400">Utilization</span>
              <span className="text-blue-600 font-bold">{utilizationRate.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-slate-50 h-2 rounded-full overflow-hidden">
              <div className="bg-blue-500 h-full" style={{ width: `${utilizationRate}%` }}></div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-4">
              <Users size={24} />
            </div>
            <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Beneficiaries</p>
            <h2 className="text-3xl font-black text-slate-900 mt-1">{project.beneficiariesCount.toLocaleString()}</h2>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between text-xs">
            <span className="text-slate-400">Cost per person</span>
            <span className="text-purple-600 font-bold">${costPerBeneficiary} USD</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
              <Target size={20} className="mr-2 text-emerald-500" />
              Project Mission & Scope
            </h3>
            <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
              <p className="text-lg">{project.description}</p>
              <div className="mt-8 grid grid-cols-2 gap-6">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="text-xs font-bold text-slate-400 uppercase mb-1">Commencement Date</p>
                  <div className="flex items-center font-bold text-slate-700">
                    <Calendar size={16} className="mr-2 text-emerald-500" />
                    {new Date(project.startDate).toLocaleDateString(undefined, { dateStyle: 'long' })}
                  </div>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="text-xs font-bold text-slate-400 uppercase mb-1">Operational Area</p>
                  <div className="flex items-center font-bold text-slate-700">
                    <Target size={16} className="mr-2 text-emerald-500" />
                    Northern Nigeria Region
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-3xl shadow-xl text-white relative overflow-hidden">
             <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold flex items-center">
                    <Sparkles size={20} className="mr-2 text-emerald-400" />
                    AI Performance Review
                  </h3>
                  {loadingAnalysis && <Loader2 size={20} className="animate-spin text-emerald-400" />}
                </div>
                {aiAnalysis ? (
                  <div className="text-slate-300 leading-relaxed italic animate-in fade-in duration-700">
                    "{aiAnalysis}"
                  </div>
                ) : (
                  <p className="text-slate-500 italic">Generating analysis of financial health and impact density...</p>
                )}
             </div>
             <div className="absolute top-0 right-0 p-4 opacity-10">
                <Sparkles size={120} />
             </div>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-6 text-center">Financial Breakdown</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={financialData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {financialData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3 mt-4">
               <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                    <span className="text-sm text-slate-600">Spent</span>
                  </div>
                  <span className="text-sm font-bold text-slate-800">${project.spent.toLocaleString()}</span>
               </div>
               <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                    <span className="text-sm text-slate-600">Unallocated</span>
                  </div>
                  <span className="text-sm font-bold text-slate-800">${(project.budget - project.spent).toLocaleString()}</span>
               </div>
            </div>
          </div>

          <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100">
             <h4 className="font-bold text-emerald-800 mb-2">Impact Goal</h4>
             <p className="text-sm text-emerald-700/80 leading-snug">
               Every $1.00 spent on this project directly supports approximately {(project.beneficiariesCount / project.spent).toFixed(3)} individuals in rural communities.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
