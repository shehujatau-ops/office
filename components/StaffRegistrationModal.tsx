
import React, { useState, useRef, useEffect } from 'react';
import { X, Camera, Save, RefreshCw, User, Briefcase, Mail, Calendar } from 'lucide-react';
import { Staff } from '../types';

interface StaffRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (staff: Omit<Staff, 'id'>) => void;
}

const StaffRegistrationModal: React.FC<StaffRegistrationModalProps> = ({ isOpen, onClose, onSave }) => {
  const [step, setStep] = useState<'details' | 'photo'>('details');
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    department: 'Operations',
    email: '',
    joinDate: new Date().toISOString().split('T')[0],
    photoUrl: ''
  });

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    if (step === 'photo' && isOpen) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [step, isOpen]);

  const startCamera = async () => {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      setStream(s);
      if (videoRef.current) videoRef.current.srcObject = s;
    } catch (err) {
      console.error("Camera access error:", err);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvasRef.current.toDataURL('image/png');
        setFormData(prev => ({ ...prev, photoUrl: dataUrl }));
        setStep('details');
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    setFormData({
      name: '',
      role: '',
      department: 'Operations',
      email: '',
      joinDate: new Date().toISOString().split('T')[0],
      photoUrl: ''
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[70] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-xl shadow-2xl animate-in zoom-in duration-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-emerald-50/50">
          <div>
            <h2 className="text-xl font-bold text-slate-800 heading-font">Staff Registration</h2>
            <p className="text-sm text-slate-500">Capture details for ID generation.</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors text-slate-400 hover:text-slate-600">
            <X size={20} />
          </button>
        </div>

        {step === 'details' ? (
          <form onSubmit={handleSubmit} className="p-8 space-y-5">
            <div className="flex justify-center mb-6">
              <div 
                onClick={() => setStep('photo')}
                className="relative w-24 h-24 rounded-2xl bg-slate-100 border-2 border-dashed border-emerald-300 flex items-center justify-center cursor-pointer hover:bg-emerald-50 transition-all group"
              >
                {formData.photoUrl ? (
                  <img src={formData.photoUrl} alt="Preview" className="w-full h-full object-cover rounded-2xl" />
                ) : (
                  <div className="text-center">
                    <Camera size={24} className="mx-auto text-emerald-500 mb-1" />
                    <span className="text-[10px] font-bold text-emerald-600 uppercase">Add Photo</span>
                  </div>
                )}
                <div className="absolute -bottom-2 -right-2 bg-emerald-600 text-white p-1.5 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                  <RefreshCw size={12} />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1 flex items-center">
                    <User size={12} className="mr-1" /> Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1 flex items-center">
                    <Briefcase size={12} className="mr-1" /> Job Role
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.role}
                    onChange={e => setFormData({...formData, role: e.target.value})}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1 flex items-center">
                  <Mail size={12} className="mr-1" /> Email Address
                </label>
                <input
                  required
                  type="email"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-sm"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Department</label>
                  <select
                    value={formData.department}
                    onChange={e => setFormData({...formData, department: e.target.value})}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none appearance-none text-sm"
                  >
                    <option>Operations</option>
                    <option>Finance</option>
                    <option>Programs</option>
                    <option>Logistics</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1 flex items-center">
                    <Calendar size={12} className="mr-1" /> Join Date
                  </label>
                  <input
                    type="date"
                    value={formData.joinDate}
                    onChange={e => setFormData({...formData, joinDate: e.target.value})}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-end space-x-3">
              <button type="button" onClick={onClose} className="px-6 py-2.5 text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors">Cancel</button>
              <button type="submit" className="px-8 py-2.5 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 shadow-lg shadow-emerald-200 flex items-center space-x-2 transition-all active:scale-95">
                <Save size={18} />
                <span>Register & Issue ID</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="p-8">
            <div className="aspect-video bg-black rounded-2xl overflow-hidden relative border-4 border-slate-800">
              <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover scale-x-[-1]" />
              <div className="absolute inset-0 border-2 border-emerald-500/50 m-8 rounded-full pointer-events-none opacity-50"></div>
            </div>
            <canvas ref={canvasRef} className="hidden" />
            <div className="mt-8 flex justify-center space-x-4">
              <button 
                onClick={() => setStep('details')}
                className="px-6 py-3 rounded-xl bg-slate-100 text-slate-600 font-bold"
              >
                Back
              </button>
              <button 
                onClick={capturePhoto}
                className="px-10 py-3 rounded-xl bg-emerald-600 text-white font-bold shadow-xl shadow-emerald-200 flex items-center space-x-2"
              >
                <Camera size={20} />
                <span>Snap Photo</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StaffRegistrationModal;
