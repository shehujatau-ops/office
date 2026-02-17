
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Project, Donor } from '../types';
import { TrendingUp, Users, DollarSign, Target } from 'lucide-react';

interface DashboardProps {
  projects: Project[];
  donors: Donor[];
}

const Dashboard: React.FC<DashboardProps> = ({ projects, donors }) => {
  const totalDonations = donors.reduce((acc, d) => acc + d.totalDonated, 0);
  const totalBeneficiaries = projects.reduce((acc, p) => acc + p.beneficiariesCount, 0);
  const activeProjects = projects.filter(p => p.status === 'Active').length;

  const projectStatusData = [
    { name: 'Active', value: projects.filter(p => p.status === 'Active').length },
    { name: 'Planning', value: projects.filter(p => p.status === 'Planning').length },
    { name: 'Completed', value: projects.filter(p => p.status === 'Completed').length },
  ];

  const budgetData = projects.map(p => ({
    name: p.title.substring(0, 15) + '...',
    budget: p.budget,
    spent: p.spent
  }));

  const COLORS = ['#10b981', '#f59e0b', '#3b82f6'];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Donations', value: `$${totalDonations.toLocaleString()}`, icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Active Projects', value: activeProjects, icon: Target, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Beneficiaries Reach', value: totalBeneficiaries.toLocaleString(), icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
          { label: 'Donation Growth', value: '+12%', icon: TrendingUp, color: 'text-amber-600', bg: 'bg-amber-50' },
        ].map((stat, idx) => (
          <div key={idx} className={`${stat.bg} p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between`}>
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <p className={`text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
            </div>
            <div className={`p-3 rounded-xl bg-white shadow-sm ${stat.color}`}>
              <stat.icon size={24} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold mb-6 text-slate-800">Project Status Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={projectStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {projectStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center space-x-4 mt-2">
            {projectStatusData.map((d, i) => (
              <div key={i} className="flex items-center space-x-1">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }}></div>
                <span className="text-xs text-slate-600">{d.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold mb-6 text-slate-800">Budget vs. Actual Spent</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={budgetData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="budget" fill="#e2e8f0" radius={[4, 4, 0, 0]} />
                <Bar dataKey="spent" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
