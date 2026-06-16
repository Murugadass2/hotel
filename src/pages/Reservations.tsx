import React, { useState } from 'react';
import { 
  Plus, 
  Calendar, 
  Filter, 
  ChevronLeft, 
  ChevronRight,
  MoreHorizontal,
  Edit2,
  Star,
  MessageSquare,
  AlertCircle,
  User,
  Bed,
  Clock,
  FileText
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import Modal from '../components/Modal';

const Reservations: React.FC = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    guestName: '',
    roomType: 'King Deluxe',
    checkIn: '',
    checkOut: '',
    requests: ''
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    toast.promise(new Promise(res => setTimeout(res, 1500)), {
      loading: 'Recording reservation...',
      success: () => {
        setIsModalOpen(false);
        return `Reservation for ${formData.guestName} created successfully!`;
      },
      error: 'System error'
    });
  };
  const reservations = [
    { id: 1, guest: 'Alexander Wright', room: '101', type: 'King', dates: 'Oct 24 — Oct 28', nights: 4, status: 'Active', requests: 'star' },
    { id: 2, guest: 'Elena Rossi', room: '102', type: 'Twin', dates: 'Oct 26 — Oct 30', nights: 4, status: 'Upcoming', requests: 'comment' },
    { id: 3, guest: 'Marcus Thorne', room: '103', type: 'Suite', dates: 'Oct 20 — Oct 24', nights: 4, status: 'Completed', requests: 'alert' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-5xl font-bold text-primary tracking-tight">Reservations</h2>
          <div className="flex gap-6 mt-6 border-b border-border-subtle">
             {['All', 'Upcoming', 'Active', 'Completed'].map((tab, i) => (
                <button key={i} className={`pb-4 text-sm font-bold transition-all ${i === 0 ? 'text-primary border-b-2 border-elegant-gold' : 'text-soft-slate hover:text-primary'}`}>
                  {tab}
                </button>
             ))}
          </div>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => navigate('/reservation-receipt')}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-border-subtle text-primary rounded-xl font-bold text-sm hover:bg-gray-50 transition-all shadow-sm"
          >
             <FileText className="w-5 h-5 text-elegant-gold" />
             Generate Receipt
          </button>
          <button 
            onClick={() => navigate('/create-reservation')}
            className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-bold text-sm shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform"
          >
             <Plus className="w-5 h-5" />
             Create Reservation
          </button>
        </div>
      </header>

      {/* Modal is added at the end */}

      {/* Filters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
         <div className="glass-card p-6 rounded-2xl flex flex-col justify-between">
            <p className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Date Range</p>
            <div className="flex justify-between items-center mt-2 group cursor-pointer">
               <span className="text-sm font-bold text-primary">Oct 24 - Oct 31, 2023</span>
               <Calendar className="w-4 h-4 text-soft-slate group-hover:text-elegant-gold transition-colors" />
            </div>
         </div>
         <div className="glass-card p-6 rounded-2xl flex flex-col justify-between">
            <p className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Room Type</p>
            <select className="bg-transparent border-none p-0 mt-2 text-sm font-bold text-primary focus:ring-0 w-full appearance-none">
               <option>All Luxury Suites</option>
               <option>King Deluxe</option>
               <option>Twin Classic</option>
            </select>
         </div>
         <div className="glass-card p-6 rounded-2xl flex flex-col justify-between">
            <p className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Status</p>
            <div className="flex justify-between items-center mt-2">
               <span className="text-sm font-bold text-primary">Active & Upcoming</span>
               <Filter className="w-4 h-4 text-soft-slate" />
            </div>
         </div>
         <div className="flex items-center justify-end">
            <button className="text-xs font-bold text-soft-slate hover:text-primary underline">Clear all filters</button>
         </div>
      </div>

      {/* Availability Timeline Placeholder */}
      <div className="glass-card rounded-[2rem] overflow-hidden">
         <div className="p-8 border-b border-border-subtle flex justify-between items-center">
            <h3 className="text-xl font-bold text-primary">Availability Timeline</h3>
            <div className="flex gap-4">
               <button className="p-2 hover:bg-background rounded-lg border border-border-subtle transition-colors"><ChevronLeft className="w-4 h-4" /></button>
               <button className="p-2 hover:bg-background rounded-lg border border-border-subtle transition-colors"><ChevronRight className="w-4 h-4" /></button>
            </div>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full border-collapse">
               <thead>
                  <tr className="bg-background/50 border-b border-border-subtle">
                     <th className="p-4 text-left text-[10px] font-bold text-soft-slate uppercase tracking-widest border-r border-border-subtle w-40">Room</th>
                     {[24, 25, 26, 27, 28, 29, 30].map(d => (
                        <th key={d} className="p-4 text-center text-[10px] font-bold text-soft-slate uppercase tracking-widest border-r border-border-subtle w-32">
                           {d} Oct
                        </th>
                     ))}
                  </tr>
               </thead>
               <tbody>
                  {[
                    { room: '101 • King', bookings: [{ start: 1, end: 4, name: 'Alexander Wright', color: 'bg-elegant-gold/10 text-elegant-gold border-elegant-gold/30' }] },
                    { room: '102 • Twin', bookings: [{ start: 3, end: 6, name: 'Elena Rossi', color: 'bg-primary/5 text-primary border-primary/20' }] },
                    { room: '103 • Suite', bookings: [{ start: 6, end: 8, name: 'Marcus Thorne', color: 'bg-soft-slate/10 text-soft-slate border-soft-slate/20' }] },
                  ].map((row, i) => (
                    <tr key={i} className="border-b border-border-subtle group">
                       <td className="p-4 text-xs font-bold text-primary border-r border-border-subtle group-hover:bg-background/50 transition-colors">{row.room}</td>
                       <td colSpan={7} className="p-2 relative h-16">
                          {row.bookings.map((b, bi) => (
                            <div 
                              key={bi}
                              className={`absolute top-2 bottom-2 rounded-full border flex items-center px-4 text-[10px] font-bold shadow-sm ${b.color}`}
                              style={{ left: `${(b.start / 7) * 100}%`, right: `${(1 - (b.end / 7)) * 100}%` }}
                            >
                               {b.name}
                            </div>
                          ))}
                       </td>
                    </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>

      {/* Recent Reservations Table */}
      <div className="glass-card rounded-[2rem] overflow-hidden">
         <div className="p-8 border-b border-border-subtle flex justify-between items-center">
            <h3 className="text-xl font-bold text-primary">Recent Reservations</h3>
            <button className="p-2 hover:bg-background rounded-lg transition-colors"><MoreHorizontal className="w-5 h-5 text-soft-slate" /></button>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full">
               <thead>
                  <tr className="bg-background text-soft-slate text-[10px] font-bold uppercase tracking-widest border-b border-border-subtle">
                     <th className="px-8 py-4 text-left">Guest Name</th>
                     <th className="px-8 py-4 text-left">Room #</th>
                     <th className="px-8 py-4 text-left">Check-in/out</th>
                     <th className="px-8 py-4 text-left">Status</th>
                     <th className="px-8 py-4 text-left">Requests</th>
                     <th className="px-8 py-4 text-right">Actions</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-border-subtle">
                  {reservations.map((res) => (
                    <tr key={res.id} className="hover:bg-background/50 transition-colors group">
                       <td className="px-8 py-6">
                          <div className="flex items-center gap-3">
                             <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center text-primary text-[10px] font-bold">
                                {res.guest.split(' ').map(n => n[0]).join('')}
                             </div>
                             <span className="text-sm font-bold text-primary">{res.guest}</span>
                          </div>
                       </td>
                       <td className="px-8 py-6 text-sm font-bold text-primary">{res.room}</td>
                       <td className="px-8 py-6">
                          <p className="text-sm font-bold text-primary">{res.dates}</p>
                          <p className="text-[10px] uppercase text-soft-slate tracking-widest font-bold">{res.nights} Nights</p>
                       </td>
                       <td className="px-8 py-6">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                             res.status === 'Active' ? 'bg-elegant-gold/20 text-elegant-gold' : 
                             res.status === 'Upcoming' ? 'bg-primary/5 text-primary' : 
                             'bg-gray-100 text-soft-slate'
                          }`}>
                            {res.status}
                          </span>
                       </td>
                       <td className="px-8 py-6">
                          <div className="flex items-center gap-2">
                             {res.requests === 'star' && <Star className="w-4 h-4 text-elegant-gold fill-elegant-gold" />}
                             {res.requests === 'comment' && <MessageSquare className="w-4 h-4 text-soft-slate" />}
                             {res.requests === 'alert' && <AlertCircle className="w-4 h-4 text-red-500" />}
                          </div>
                       </td>
                       <td className="px-8 py-6 text-right">
                          <button className="p-2 text-soft-slate hover:text-primary transition-colors hover:bg-background rounded-lg">
                             <Edit2 className="w-4 h-4" />
                          </button>
                       </td>
                    </tr>
                  ))}
               </tbody>
            </table>
         </div>
         <div className="p-6 bg-background/30 text-center">
            <button className="text-xs font-bold text-primary hover:underline">View All 142 Reservations</button>
         </div>
      </div>
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Create New Reservation"
      >
        <form onSubmit={handleCreate} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="col-span-2 space-y-2">
              <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest pl-1">Guest Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-slate w-4 h-4" />
                <input 
                  type="text" required
                  placeholder="e.g. John Doe"
                  className="w-full bg-background border-none rounded-xl py-4 pl-12 pr-6 text-sm focus:ring-2 focus:ring-elegant-gold"
                  onChange={(e) => setFormData({...formData, guestName: e.target.value})}
                />
              </div>
            </div>
            <div className="col-span-1 space-y-2">
              <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest pl-1">Check-in Date</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-slate w-4 h-4" />
                <input 
                  type="date" required
                  className="w-full bg-background border-none rounded-xl py-4 pl-12 pr-6 text-sm focus:ring-2 focus:ring-elegant-gold"
                  onChange={(e) => setFormData({...formData, checkIn: e.target.value})}
                />
              </div>
            </div>
            <div className="col-span-1 space-y-2">
              <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest pl-1">Check-out Date</label>
              <div className="relative">
                <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-slate w-4 h-4" />
                <input 
                  type="date" required
                  className="w-full bg-background border-none rounded-xl py-4 pl-12 pr-6 text-sm focus:ring-2 focus:ring-elegant-gold"
                  onChange={(e) => setFormData({...formData, checkOut: e.target.value})}
                />
              </div>
            </div>
            <div className="col-span-2 space-y-2">
              <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest pl-1">Room Type</label>
              <div className="relative">
                <Bed className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-slate w-4 h-4" />
                <select 
                  className="w-full bg-background border-none rounded-xl py-4 pl-12 pr-6 text-sm focus:ring-2 focus:ring-elegant-gold appearance-none"
                  onChange={(e) => setFormData({...formData, roomType: e.target.value})}
                >
                  <option>King Deluxe Suite</option>
                  <option>Twin Classic Room</option>
                  <option>Presidential Suite</option>
                </select>
              </div>
            </div>
            <div className="col-span-2 space-y-2">
              <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest pl-1">Special Requests</label>
              <textarea 
                placeholder="e.g. Early check-in, dietary requirements..."
                className="w-full bg-background border-none rounded-xl py-4 px-6 text-sm focus:ring-2 focus:ring-elegant-gold min-h-[100px]"
                onChange={(e) => setFormData({...formData, requests: e.target.value})}
              />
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
              className="flex-[2] py-4 bg-elegant-gold text-deep-charcoal font-bold rounded-xl shadow-lg shadow-elegant-gold/20 hover:scale-[1.02] transition-transform"
            >
              Confirm Reservation
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Reservations;
