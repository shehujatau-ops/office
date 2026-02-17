
import React, { useState } from 'react';
import { generateImpactReport } from '../services/geminiService';
import { Project, Donor } from '../types';
import { Sparkles, FileText, Send, Loader2 } from 'lucide-react';

interface AIServiceProps {
  projects: Project[];
  donors: Donor[];
}

const AIService: React.FC<AIServiceProps> = ({ projects, donors }) => {
  const [report, setReport] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleGenerateReport = async () => {
    setLoading(true);
    const result = await generateImpactReport(projects, donors);
    setReport(result);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-gradient-to-br from-emerald-600 to-teal-800 rounded-3xl p-10 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm">
            <Sparkles size={32} />
          </div>
          <h2 className="text-3xl font-bold mb-4 heading-font">AI Impact Strategist</h2>
          <p className="text-emerald-50/80 text-lg mb-8 max-w-xl">
            Leverage advanced AI to analyze Foundation data and generate professional reports, donor communication, and strategic insights instantly.
          </p>
          <button 
            onClick={handleGenerateReport}
            disabled={loading}
            className="flex items-center space-x-3 bg-white text-emerald-800 px-8 py-4 rounded-2xl font-bold hover:bg-emerald-50 transition-all shadow-lg active:scale-95 disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" /> : <FileText size={20} />}
            <span>{loading ? 'Analyzing Data...' : 'Generate Impact Report'}</span>
          </button>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-emerald-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-teal-500/20 rounded-full blur-3xl"></div>
      </div>

      {report && (
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 animate-in slide-in-from-bottom duration-500">
          <div className="flex justify-between items-center mb-8 border-b border-slate-100 pb-4">
            <h3 className="text-xl font-bold text-slate-800">Generated Quarterly Summary</h3>
            <button className="text-emerald-600 font-medium hover:underline">Download PDF</button>
          </div>
          <div className="prose prose-slate max-w-none text-slate-700 whitespace-pre-wrap leading-relaxed">
            {report}
          </div>
        </div>
      )}

      <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200">
        <h4 className="font-bold text-slate-800 mb-4">What can I help with?</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            "Summarize the Clean Water Initiative progress",
            "Draft a proposal for new education scholarships",
            "Calculate donor retention rates for Q1",
            "Write social media posts for project updates"
          ].map((prompt, i) => (
            <button key={i} className="bg-white p-4 rounded-xl border border-slate-200 text-left text-sm text-slate-600 hover:border-emerald-300 hover:bg-emerald-50 transition-all flex justify-between items-center group">
              <span>{prompt}</span>
              <Send size={16} className="text-slate-400 group-hover:text-emerald-500" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AIService;
