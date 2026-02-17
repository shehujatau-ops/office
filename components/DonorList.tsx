
import React, { useState } from 'react';
import { Donor } from '../types';
import { Search, Mail, Filter, Download } from 'lucide-react';
import { generateThankYouNote } from '../services/geminiService';

interface DonorListProps {
  donors: Donor[];
}

const DonorList: React.FC<DonorListProps> = ({ donors }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [generatingFor, setGeneratingFor] = useState<string | null>(null);
  const [thankYouNote, setThankYouNote] = useState<string | null>(null);

  const filteredDonors = donors.filter(d => 
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    d.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleGenerateThanks = async (donor: Donor) => {
    setGeneratingFor(donor.id);
    const note = await generateThankYouNote(donor.name, donor.totalDonated);
    setThankYouNote(note);
    setGeneratingFor(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Our Donors</h2>
          <p className="text-slate-500">Tracking contributions that drive change.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="p-2 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50">
            <Filter size={20} />
          </button>
          <button className="p-2 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50">
            <Download size={20} />
          </button>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input 
          type="text" 
          placeholder="Search donors by name or email..."
          className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Donor</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Contribution</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Last Donation</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredDonors.map((donor) => (
                <tr key={donor.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold mr-3">
                        {donor.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800">{donor.name}</p>
                        <p className="text-xs text-slate-500">{donor.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-slate-100 rounded text-xs font-medium text-slate-600">
                      {donor.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-bold text-emerald-600">
                    ${donor.totalDonated.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    {new Date(donor.lastDonationDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => handleGenerateThanks(donor)}
                      disabled={generatingFor === donor.id}
                      className="text-emerald-600 hover:text-emerald-700 flex items-center space-x-1 text-sm font-medium disabled:opacity-50"
                    >
                      <Mail size={16} />
                      <span>{generatingFor === donor.id ? 'Writing...' : 'Thank'}</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {thankYouNote && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-2xl w-full shadow-2xl animate-in fade-in zoom-in duration-300">
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <span className="bg-emerald-100 text-emerald-600 p-2 rounded-xl mr-3">
                <Sparkles size={20} />
              </span>
              AI-Generated Thank You Note
            </h3>
            <div className="bg-slate-50 p-6 rounded-2xl text-slate-700 leading-relaxed italic whitespace-pre-wrap border border-slate-200">
              {thankYouNote}
            </div>
            <div className="mt-6 flex justify-end space-x-3">
              <button 
                onClick={() => setThankYouNote(null)}
                className="px-6 py-2 rounded-xl bg-slate-100 text-slate-600 font-medium hover:bg-slate-200"
              >
                Close
              </button>
              <button className="px-6 py-2 rounded-xl bg-emerald-600 text-white font-medium hover:bg-emerald-700 shadow-sm">
                Copy Note
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Helper icon
const Sparkles = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>
);

export default DonorList;
