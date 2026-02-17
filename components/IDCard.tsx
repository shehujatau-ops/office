
import React from 'react';
import { Staff } from '../types';
import { QrCode, ShieldCheck } from 'lucide-react';

interface IDCardProps {
  staff: Staff;
}

const IDCard: React.FC<IDCardProps> = ({ staff }) => {
  return (
    <div className="relative w-80 h-[480px] bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100 transition-transform hover:scale-105 duration-500">
      {/* Top Header Section */}
      <div className="absolute top-0 w-full h-40 bg-emerald-900 flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-white/10 w-12 h-12 rounded-full mb-2 flex items-center justify-center">
           <span className="text-white font-bold text-xl heading-font">HS</span>
        </div>
        <h2 className="text-white text-xs font-bold tracking-widest uppercase">Halima Sa'adiya</h2>
        <p className="text-emerald-400 text-[10px] uppercase font-medium tracking-tighter">Foundation</p>
      </div>

      {/* Decorative Wave */}
      <div className="absolute top-36 w-full h-12 bg-white rounded-t-[3rem]"></div>

      {/* Profile Image Section */}
      <div className="relative mt-24 flex flex-col items-center px-8 text-center">
        <div className="w-32 h-32 rounded-3xl overflow-hidden border-4 border-white shadow-xl bg-slate-50 relative z-10">
          {staff.photoUrl ? (
            <img src={staff.photoUrl} alt={staff.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-emerald-50 text-emerald-300">
              <span className="text-4xl font-black">{staff.name.charAt(0)}</span>
            </div>
          )}
        </div>

        <div className="mt-4">
          <h3 className="text-xl font-bold text-slate-800 heading-font">{staff.name}</h3>
          <p className="text-emerald-600 font-bold text-sm uppercase tracking-wider">{staff.role}</p>
          <div className="mt-1 inline-flex items-center px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-bold uppercase">
             {staff.department}
          </div>
        </div>

        <div className="mt-8 w-full space-y-3 pt-6 border-t border-slate-100">
          <div className="flex justify-between items-center text-[10px]">
            <span className="text-slate-400 font-bold uppercase tracking-widest">Employee ID</span>
            <span className="text-slate-800 font-mono font-bold">{staff.id}</span>
          </div>
          <div className="flex justify-between items-center text-[10px]">
            <span className="text-slate-400 font-bold uppercase tracking-widest">Valid Until</span>
            <span className="text-slate-800 font-mono font-bold">12 / 2026</span>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between w-full opacity-60">
           <QrCode size={40} className="text-slate-300" />
           <div className="text-right">
              <ShieldCheck size={20} className="text-emerald-500 ml-auto mb-1" />
              <p className="text-[8px] font-bold text-slate-400 uppercase leading-none">Verified<br/>Staff</p>
           </div>
        </div>
      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 w-full h-2 bg-emerald-600"></div>
    </div>
  );
};

export default IDCard;
