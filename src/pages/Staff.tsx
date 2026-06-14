import React, { useState } from 'react';
import { 
  Users, 
  UserPlus, 
  ShieldCheck, 
  Clock, 
  MoreHorizontal,
  Mail,
  Phone,
  ArrowRight,
  UserCircle
} from 'lucide-react';
import { toast } from 'sonner';
import Modal from '../components/Modal';

const Staff: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Staff',
    password: ''
  });

  const staffList = [
    { id: 1, name: 'Julianne Moore', role: 'Full-time Front Desk', email: 'julianne.m@example.com', status: 'Online', shift: 'Morning' },
    { id: 2, name: 'Michael Chen', role: 'Operations Manager', email: 'm.chen@example.com', status: 'Offline', shift: 'Evening' },
    { id: 3, name: 'Sarah Wilson', role: 'Housekeeping Supervisor', email: 's.wilson@example.com', status: 'Online', shift: 'All-day' },
  ];

  const handleCreateStaff = (e: React.FormEvent) => {
    e.preventDefault();
    toast.promise(new Promise(res => setTimeout(res, 1500)), {
      loading: 'Generating staff credentials...',
      success: () => {
        setIsModalOpen(false);
        return `Login created for ${formData.name}! Credentials sent to ${formData.email}`;
      },
      error: 'Failed to create login'
    });
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-5xl font-bold text-primary tracking-tight">Staff Management</h2>
          <p className="text-soft-slate text-lg mt-2">Manage team accounts, roles, and shift assignments.</p>
        </div>
        <button 
           onClick={() => setIsModalOpen(true)}
           className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-bold text-sm shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform"
        >
           <UserPlus className="w-5 h-5" />
           Create Staff Login
        </button>
      </header>

      {/* Staff Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="glass-card p-8 rounded-3xl">
            <Users className="w-8 h-8 text-primary mb-4" />
            <p className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Total Staff</p>
            <p className="text-3xl font-bold text-primary mt-1">24 Active</p>
         </div>
         <div className="glass-card p-8 rounded-3xl">
            <ShieldCheck className="w-8 h-8 text-green-600 mb-4" />
            <p className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Roles Defined</p>
            <p className="text-3xl font-bold text-primary mt-1">8 Departments</p>
         </div>
         <div className="glass-card p-8 rounded-3xl">
            <Clock className="w-8 h-8 text-elegant-gold mb-4" />
            <p className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">On Shift Now</p>
            <p className="text-3xl font-bold text-primary mt-1">12 Members</p>
         </div>
      </div>

      <div className="glass-card rounded-[2.5rem] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-background text-soft-slate text-[10px] font-bold uppercase tracking-widest border-b border-border-subtle">
                <th className="px-8 py-6">Member</th>
                <th className="px-8 py-6">Role / Department</th>
                <th className="px-8 py-6">Shift</th>
                <th className="px-8 py-6">Status</th>
                <th className="px-8 py-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {staffList.map((member) => (
                <tr key={member.id} className="hover:bg-background/20 transition-colors group">
                  <td className="px-8 py-8">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-white border border-border-subtle flex items-center justify-center text-primary shadow-sm font-bold">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-primary">{member.name}</p>
                        <p className="text-[10px] text-soft-slate font-medium lowercase tracking-normal">{member.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-8 px-6 text-sm font-medium text-primary">
                    <span className="px-3 py-1 bg-primary/5 rounded-lg border border-primary/10">
                      {member.role}
                    </span>
                  </td>
                  <td className="px-8 py-8">
                    <div className="flex items-center gap-2 text-xs text-soft-slate font-bold">
                       <Clock className="w-4 h-4" /> {member.shift}
                    </div>
                  </td>
                  <td className="px-8 py-8">
                    <div className="flex items-center gap-2">
                       <div className={`w-2 h-2 rounded-full ${member.status === 'Online' ? 'bg-green-500 shadow-sm shadow-green-500/50' : 'bg-gray-300'}`} />
                       <span className="text-xs font-bold text-primary">{member.status}</span>
                    </div>
                  </td>
                  <td className="px-8 py-8 text-right">
                    <button className="p-3 text-soft-slate hover:text-primary bg-background/50 rounded-xl transition-all hover:scale-105">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create Staff Login">
        <form onSubmit={handleCreateStaff} className="space-y-6">
           <div className="space-y-4">
              <div className="space-y-2">
                 <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest pl-1">Full Name</label>
                 <div className="relative">
                    <UserCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-slate w-4 h-4" />
                    <input 
                      type="text" required 
                      placeholder="e.g. Michael Chen"
                      className="w-full bg-background border-none rounded-2xl py-4 pl-12 pr-6 text-sm font-bold focus:ring-2 focus:ring-elegant-gold"
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                 </div>
              </div>
              <div className="space-y-2">
                 <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest pl-1">Work Email</label>
                 <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-slate w-4 h-4" />
                    <input 
                      type="email" required 
                      placeholder="staff@drizzledrop.com"
                      className="w-full bg-background border-none rounded-2xl py-4 pl-12 pr-6 text-sm font-bold focus:ring-2 focus:ring-elegant-gold"
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                 </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest pl-1">System Role</label>
                    <select 
                      className="w-full bg-background border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-elegant-gold appearance-none"
                      onChange={(e) => setFormData({...formData, role: e.target.value})}
                    >
                       <option>Staff (Default)</option>
                       <option>Supervisor</option>
                       <option>Manager</option>
                       <option>Maintenance</option>
                    </select>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest pl-1">Initial Password</label>
                    <input 
                      type="password" required 
                      placeholder="••••••••"
                      className="w-full bg-background border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-elegant-gold"
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                    />
                 </div>
              </div>
           </div>
           <button type="submit" className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.01] transition-transform">
              Send Invitation & Create Account
           </button>
        </form>
      </Modal>
    </div>
  );
};

export default Staff;
