
import React, { useState } from 'react';
import { Staff } from '../types';
import { UserPlus, Search, IdCard, Download, Trash2, ChevronRight } from 'lucide-react';
import StaffRegistrationModal from './StaffRegistrationModal';
import IDCard from './IDCard';

interface StaffManagementProps {
  staffList: Staff[];
  onAddStaff: (staff: Omit<Staff, 'id'>) => void;
}

const StaffManagement: React.FC<StaffManagementProps> = ({ staffList, onAddStaff }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);

  const filteredStaff = staffList.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Foundation Staff</h2>
          <p className="text-slate-500">Manage team members and identification cards.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-2xl transition-all shadow-lg active:scale-95 font-bold"
        >
          <UserPlus size={20} />
          <span>Register New Staff</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search by name or position..."
              className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-emerald-500 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="divide-y divide-slate-50">
              {filteredStaff.map((staff) => (
                <div 
                  key={staff.id} 
                  onClick={() => setSelectedStaff(staff)}
                  className={`group flex items-center p-5 cursor-pointer transition-all hover:bg-emerald-50/30 ${selectedStaff?.id === staff.id ? 'bg-emerald-50 border-l-4 border-emerald-500' : ''}`}
                >
                  <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0 border-2 border-white shadow-sm">
                    {staff.photoUrl ? (
                      <img src={staff.photoUrl} alt={staff.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-emerald-50 text-emerald-600 font-bold text-xl">
                        {staff.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div className="ml-4 flex-1">
                    <h4 className="font-bold text-slate-800 group-hover:text-emerald-700 transition-colors">{staff.name}</h4>
                    <p className="text-xs text-slate-500 flex items-center mt-0.5 font-medium">
                      {staff.role} • <span className="ml-1 text-emerald-600">{staff.department}</span>
                    </p>
                  </div>
                  <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-white rounded-xl shadow-sm transition-all">
                       <IdCard size={18} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-white rounded-xl shadow-sm transition-all">
                       <Trash2 size={18} />
                    </button>
                    <ChevronRight size={20} className="text-slate-300" />
                  </div>
                </div>
              ))}
              {filteredStaff.length === 0 && (
                <div className="p-10 text-center text-slate-400 italic">No staff members found matching your search.</div>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24">
            {selectedStaff ? (
              <div className="flex flex-col items-center">
                <div className="mb-6 flex justify-between w-full max-w-80">
                  <h3 className="font-bold text-slate-800 flex items-center">
                    <IdCard size={18} className="mr-2 text-emerald-600" /> ID Preview
                  </h3>
                  <button className="text-emerald-600 hover:text-emerald-700 text-xs font-bold uppercase tracking-widest flex items-center">
                    <Download size={14} className="mr-1" /> PDF
                  </button>
                </div>
                <IDCard staff={selectedStaff} />
              </div>
            ) : (
              <div className="h-[480px] w-80 mx-auto rounded-[2.5rem] border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-8 text-center bg-slate-50/50">
                <div className="w-16 h-16 rounded-3xl bg-white shadow-sm flex items-center justify-center mb-4 text-slate-300">
                  <IdCard size={32} />
                </div>
                <h4 className="font-bold text-slate-400">ID Viewer</h4>
                <p className="text-xs text-slate-400 mt-2">Select a staff member from the list to preview and print their official Foundation ID card.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <StaffRegistrationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={onAddStaff}
      />
    </div>
  );
};

export default StaffManagement;
