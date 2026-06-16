import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Download, 
  UserPlus, 
  MoreHorizontal,
  Mail,
  Phone,
  Calendar,
  Crown,
  MapPin,
  Tag,
  IdCard,
  Home,
  BedDouble
} from 'lucide-react';
import { toast } from 'sonner';
import Modal from '../components/Modal';

const Customers: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    idProof: '',
    roomNo: '',
    roomType: 'Deluxe Room',
    status: 'New'
  });

  const handleAddGuest = (e: React.FormEvent) => {
    e.preventDefault();
    toast.promise(new Promise(res => setTimeout(res, 1200)), {
      loading: 'Adding guest to directory...',
      success: () => {
        setIsModalOpen(false);
        return `${formData.name} added successfully!`;
      },
      error: 'Failed to add guest'
    });
  };
  const customers = [
    { id: 1, name: 'Robert Fox', email: 'robert.fox@gmail.com', phone: '+91 98765 43210', idProof: 'Aadhar: **** 1234', address: 'Bangalore, KA', roomNo: '101', roomType: 'Deluxe Room', status: 'Elite', lastVisit: '2 days ago' },
    { id: 2, name: 'Jane Cooper', email: 'jane.c@outlook.com', phone: '+91 87654 32109', idProof: 'PAN: ABCDE1234F', address: 'Chennai, TN', roomNo: '204', roomType: 'Standard Room', status: 'Gold', lastVisit: '1 month ago' },
    { id: 3, name: 'Wade Warren', email: 'wade.w@yahoo.com', phone: '+91 76543 21098', idProof: 'Driving License', address: 'Mumbai, MH', roomNo: '302', roomType: 'Triple Room', status: 'New', lastVisit: 'Just now' },
    { id: 4, name: 'Guy Hawkins', email: 'guy.h@gmail.com', phone: '+91 65432 10987', idProof: 'Voter ID', address: 'Delhi, DL', roomNo: '105', roomType: 'Deluxe Room', status: 'Gold', lastVisit: '1 week ago' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-5xl font-bold text-primary tracking-tight">Customer Directory</h2>
          <p className="text-soft-slate text-lg mt-2">Manage your guest profiles and loyalty programs.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-soft-slate/20 rounded-xl font-bold text-sm text-soft-slate">
            <Download className="w-4 h-4" />
            Export List
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-6 py-3 bg-elegant-gold text-deep-charcoal rounded-xl font-bold text-sm shadow-xl shadow-elegant-gold/20 hover:scale-[1.02] transition-transform"
          >
            <UserPlus className="w-5 h-5" />
            Add New Guest
          </button>
        </div>
      </header>

      {/* Modal JSX will be added at the bottom */}

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="glass-card p-6 rounded-2xl">
            <p className="text-[10px] font-bold text-soft-slate uppercase tracking-widest mb-1">Total Guests</p>
            <p className="text-3xl font-bold text-primary">1,482</p>
            <div className="mt-4 flex items-center gap-2 text-xs text-green-600 font-bold">
               <Users className="w-4 h-4" /> +12 this week
            </div>
         </div>
         <div className="glass-card p-6 rounded-2xl">
            <p className="text-[10px] font-bold text-soft-slate uppercase tracking-widest mb-1">Returning Guests</p>
            <p className="text-3xl font-bold text-primary">540</p>
            <div className="mt-4 w-full h-1.5 bg-background rounded-full">
               <div className="h-full bg-elegant-gold rounded-full" style={{ width: '36%' }} />
            </div>
         </div>
         <div className="glass-card p-6 rounded-2xl">
            <p className="text-[10px] font-bold text-soft-slate uppercase tracking-widest mb-1">Customer Satisfaction</p>
            <p className="text-3xl font-bold text-primary">4.9/5</p>
            <div className="mt-4 flex gap-1">
               {[1, 2, 3, 4, 5].map(i => <Crown key={i} className="w-4 h-4 text-elegant-gold fill-elegant-gold" />)}
            </div>
         </div>
      </div>

      {/* Main Content Area */}
      <div className="glass-card rounded-[2.5rem] overflow-hidden">
        <div className="p-8 border-b border-border-subtle flex justify-between items-center bg-background/30">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-slate w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search by name, email, or loyalty ID..."
              className="w-full bg-white border border-border-subtle rounded-xl py-3 pl-12 pr-4 text-sm focus:ring-2 focus:ring-elegant-gold focus:border-transparent transition-all"
            />
          </div>
          <div className="flex gap-4">
             <button className="text-sm font-bold text-soft-slate hover:text-primary">Filter</button>
             <button className="text-sm font-bold text-soft-slate hover:text-primary">Sort</button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-background text-soft-slate text-[10px] font-bold uppercase tracking-widest border-b border-border-subtle">
                <th className="px-8 py-4 text-left">Guest / ID Proof</th>
                <th className="px-8 py-4 text-left">Internal Contact / Address</th>
                <th className="px-8 py-4 text-left">Membership</th>
                <th className="px-8 py-4 text-left">Last Stay (Room)</th>
                <th className="px-8 py-4 text-left">Last Interaction</th>
                <th className="px-8 py-4 text-right">Settings</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {customers.map((guest) => (
                <tr key={guest.id} className="hover:bg-background/20 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-background border border-border-subtle overflow-hidden">
                        <img 
                          src={`https://ui-avatars.com/api/?name=${guest.name}&background=random&color=fff`} 
                          alt={guest.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-primary">{guest.name}</p>
                        <p className="text-[10px] text-elegant-gold font-bold flex items-center gap-1">
                          <IdCard className="w-3 h-3" /> {guest.idProof}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-soft-slate">
                        <Mail className="w-3 h-3" /> {guest.email}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-soft-slate">
                        <MapPin className="w-3 h-3" /> {guest.address}
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                       <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                          guest.status === 'Elite' ? 'bg-black text-elegant-gold' : 
                          guest.status === 'Gold' ? 'bg-elegant-gold/10 text-elegant-gold' : 
                          'bg-gray-100 text-soft-slate'
                       }`}>
                         {guest.status}
                       </span>
                       {guest.status === 'Elite' && <Crown className="w-4 h-4 text-elegant-gold" />}
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                       <Home className="w-4 h-4 text-elegant-gold" />
                       <span className="text-sm font-bold text-primary">{guest.roomNo}</span>
                       <span className="text-[10px] text-soft-slate font-bold uppercase">({guest.roomType})</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2 text-xs text-soft-slate">
                       <Calendar className="w-3 h-3" /> {guest.lastVisit}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="p-2 text-soft-slate hover:text-primary hover:bg-background rounded-lg transition-all">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-8 border-t border-border-subtle bg-background/10">
          <div className="flex items-center justify-between">
             <p className="text-xs text-soft-slate font-medium text-center w-full">Showing 10 of 1,482 customers</p>
          </div>
        </div>
      </div>
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Guest Profile"
      >
        <form onSubmit={handleAddGuest} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="col-span-2 space-y-2">
              <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest pl-1">Full Name</label>
              <div className="relative">
                <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-slate w-4 h-4" />
                <input 
                  type="text" required
                  placeholder="e.g. Robert Fox"
                  className="w-full bg-background border-none rounded-xl py-4 pl-12 pr-6 text-sm focus:ring-2 focus:ring-elegant-gold"
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
            </div>
            <div className="col-span-1 space-y-2">
              <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest pl-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-slate w-4 h-4" />
                <input 
                  type="email" required
                  placeholder="robert@example.com"
                  className="w-full bg-background border-none rounded-xl py-4 pl-12 pr-6 text-sm focus:ring-2 focus:ring-elegant-gold"
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>
            <div className="col-span-1 space-y-2">
              <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest pl-1">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-slate w-4 h-4" />
                <input 
                  type="tel" required
                  placeholder="+1 (555) 000-0000"
                  className="w-full bg-background border-none rounded-xl py-4 pl-12 pr-6 text-sm focus:ring-2 focus:ring-elegant-gold"
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
            </div>
            <div className="col-span-2 space-y-2">
              <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest pl-1">Home Address</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-slate w-4 h-4" />
                <input 
                  type="text"
                  placeholder="Street, City, Country"
                  className="w-full bg-background border-none rounded-xl py-4 pl-12 pr-6 text-sm focus:ring-2 focus:ring-elegant-gold"
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
              </div>
            </div>
            <div className="col-span-1 space-y-2">
              <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest pl-1">ID Proof Details</label>
              <div className="relative">
                <IdCard className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-slate w-4 h-4" />
                <input 
                  type="text" required
                  placeholder="e.g. Aadhar / PAN"
                  className="w-full bg-background border-none rounded-xl py-4 pl-12 pr-6 text-sm focus:ring-2 focus:ring-elegant-gold"
                  onChange={(e) => setFormData({...formData, idProof: e.target.value})}
                />
              </div>
            </div>
            <div className="col-span-1 space-y-2">
              <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest pl-1">Room Assignment</label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Home className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-slate w-4 h-4" />
                  <input 
                    type="text" placeholder="No."
                    className="w-full bg-background border-none rounded-xl py-4 pl-12 pr-4 text-sm focus:ring-2 focus:ring-elegant-gold"
                    onChange={(e) => setFormData({...formData, roomNo: e.target.value})}
                  />
                </div>
                <select 
                  className="w-full bg-background border-none rounded-xl py-4 px-4 text-sm focus:ring-2 focus:ring-elegant-gold appearance-none flex-[2]"
                  onChange={(e) => setFormData({...formData, roomType: e.target.value})}
                >
                  <option value="Standard Room">Standard Rm</option>
                  <option value="Deluxe Room">Deluxe Rm</option>
                  <option value="Triple Room">Triple Rm</option>
                </select>
              </div>
            </div>
            <div className="col-span-2 space-y-2">
              <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest pl-1">Loyalty Tier</label>
              <div className="relative">
                <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-slate w-4 h-4" />
                <select 
                  className="w-full bg-background border-none rounded-xl py-4 pl-12 pr-6 text-sm focus:ring-2 focus:ring-elegant-gold appearance-none"
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                >
                  <option>New Guest</option>
                  <option>Gold Member</option>
                  <option>Elite Member</option>
                </select>
              </div>
            </div>
          </div>
          <div className="flex gap-4 pt-4">
            <button 
              type="button" 
              onClick={() => setIsModalOpen(false)}
              className="flex-1 py-4 border border-border-subtle rounded-xl font-bold text-soft-slate hover:bg-background transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="flex-[2] py-4 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform"
            >
              Add Guest Profile
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Customers;
