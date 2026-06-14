import React, { useEffect, useState } from 'react';
import { 
  TrendingUp, 
  DoorOpen, 
  BookOpen, 
  CreditCard,
  Download,
  Luggage,
  UserPlus
} from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';
import Modal from '../components/Modal';

interface Stats {
  totalReservations: number;
  monthlyRevenue: number;
  occupancyRate: number;
  availableRooms: number;
  totalRooms: number;
}

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [stats, setStats] = useState<Stats>({
    totalReservations: 1284,
    monthlyRevenue: 42900,
    occupancyRate: 82,
    availableRooms: 8,
    totalRooms: 45
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/reports/dashboard-stats');
        if (res.data) setStats(res.data);
      } catch (err) {
        console.error('Error fetching stats:', err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero Section */}
      <section className="flex justify-between items-end">
        <div>
          <h2 className="text-5xl font-bold text-primary tracking-tight">Good morning, {user?.full_name?.split(' ')[0] || 'Admin'}</h2>
          <p className="text-soft-slate text-lg mt-2">You have <span className="font-bold text-primary">14 open reservations</span> for today's check-in.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => toast.promise(new Promise(res => setTimeout(res, 1200)), {
              loading: 'Preparing daily report...',
              success: 'Report downloaded successfully',
              error: 'Failed to generate report'
            })}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-soft-slate/20 rounded-xl font-bold text-sm text-soft-slate hover:border-elegant-gold hover:text-elegant-gold transition-all"
          >
            <Download className="w-4 h-4" />
            Export Daily Report
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-6 py-3 bg-elegant-gold text-deep-charcoal rounded-xl font-bold text-sm hover:scale-105 transition-all shadow-lg shadow-elegant-gold/10"
          >
            <UserPlus className="w-4 h-4" />
            New Boarding
          </button>
        </div>
      </section>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="New Guest Boarding (Check-in)"
      >
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            toast.success('Check-in successful!');
            setIsModalOpen(false);
          }}
          className="space-y-6"
        >
           <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                   <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest pl-1">Guest Name</label>
                   <input type="text" placeholder="Full Name" className="w-full bg-background border-none rounded-xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-elegant-gold" required />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest pl-1">ID / Passport #</label>
                   <input type="text" placeholder="ID Number" className="w-full bg-background border-none rounded-xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-elegant-gold" required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest pl-1">Assigned Room</label>
                    <select className="w-full bg-background border-none rounded-xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-elegant-gold appearance-none">
                       <option>Room 101 (King)</option>
                       <option>Room 102 (Twin)</option>
                       <option>Room 305 (Suite)</option>
                    </select>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest pl-1">Departure Date</label>
                    <input type="date" className="w-full bg-background border-none rounded-xl py-4 px-6 text-sm font-medium focus:ring-2 focus:ring-elegant-gold" required />
                 </div>
              </div>
              <div className="space-y-2">
                 <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest pl-1">Special Boarding Notes</label>
                 <textarea placeholder="e.g. Needs extra towels, airport shuttle requested..." className="w-full bg-background border-none rounded-xl py-4 px-6 text-sm font-medium focus:ring-2 focus:ring-elegant-gold min-h-[80px]" />
              </div>
           </div>
           <button type="submit" className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-lg hover:scale-[1.01] transition-transform">Complete Boarding Process</button>
        </form>
      </Modal>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-8 rounded-2xl flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
              <BookOpen className="w-6 h-6" />
            </div>
            <span className="text-[#2e7d32] text-xs font-bold flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +12%
            </span>
          </div>
          <div className="mt-6">
            <p className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Total Reservations</p>
            <p className="text-3xl font-bold text-primary mt-1">{stats.totalReservations.toLocaleString()}</p>
          </div>
        </div>

        <div className="glass-card p-8 rounded-2xl flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="w-12 h-12 rounded-xl bg-elegant-gold/10 flex items-center justify-center text-elegant-gold">
              <CreditCard className="w-6 h-6" />
            </div>
            <div className="h-8 w-20 opacity-30">
              <svg className="w-full h-full" viewBox="0 0 100 40">
                <path d="M0 35 Q 20 10, 40 25 T 80 5 T 100 15" fill="none" stroke="#D4AF37" strokeWidth="2" />
              </svg>
            </div>
          </div>
          <div className="mt-6">
            <p className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Revenue (Monthly)</p>
            <p className="text-3xl font-bold text-primary mt-1">${stats.monthlyRevenue.toLocaleString()}</p>
          </div>
        </div>

        <div className="glass-card p-8 rounded-2xl flex items-center gap-6">
          <div className="relative w-20 h-20">
            <svg className="w-full h-full transform -rotate-90">
              <circle className="text-gray-100" cx="40" cy="40" fill="transparent" r="34" stroke="currentColor" strokeWidth="6" />
              <circle 
                className="text-elegant-gold transition-all duration-1000" 
                cx="40" cy="40" fill="transparent" r="34" 
                stroke="currentColor" strokeWidth="6"
                strokeDasharray="213"
                strokeDashoffset={213 - (213 * stats.occupancyRate) / 100}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-bold text-primary">{stats.occupancyRate}%</span>
            </div>
          </div>
          <div>
            <p className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Occupancy</p>
            <p className="text-2xl font-bold text-primary mt-1">{stats.occupancyRate > 70 ? 'High' : 'Normal'}</p>
          </div>
        </div>

        <div className="glass-card p-8 rounded-2xl flex flex-col justify-between">
          <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center text-red-600">
            <DoorOpen className="w-6 h-6" />
          </div>
          <div className="mt-6">
            <p className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Available Rooms</p>
            <p className="text-3xl font-bold text-primary mt-1">
              0{stats.availableRooms} <span className="text-xs font-normal text-soft-slate lowercase tracking-normal">/ {stats.totalRooms} Total</span>
            </p>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-12 gap-6">
        {/* Chart Area */}
        <div className="col-span-12 lg:col-span-8 glass-card p-8 rounded-2xl min-h-[400px]">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-xl font-bold text-primary">Booking Analytics</h3>
              <p className="text-sm text-soft-slate">Monthly overview of reservations vs check-ins</p>
            </div>
            <select className="bg-background border-none rounded-lg text-xs font-bold text-soft-slate focus:ring-elegant-gold">
              <option>Last 6 Months</option>
              <option>Last Year</option>
            </select>
          </div>
          
          <div className="h-64 relative flex items-end">
            <svg className="w-full h-full" viewBox="0 0 800 200">
              <defs>
                <linearGradient id="grad1" x1="0%" x2="0%" y1="0%" y2="100%">
                  <stop offset="0%" style={{ stopColor: 'rgba(212, 175, 55, 0.2)', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: 'rgba(212, 175, 55, 0)', stopOpacity: 1 }} />
                </linearGradient>
              </defs>
              <path d="M0,180 C100,160 200,40 300,100 C400,140 500,20 600,60 C700,80 800,40 800,40 L800,200 L0,200 Z" fill="url(#grad1)" />
              <path d="M0,180 C100,160 200,40 300,100 C400,140 500,20 600,60 C700,80 800,40 800,40" fill="none" stroke="#D4AF37" strokeWidth="3" />
              <circle cx="300" cy="100" fill="#D4AF37" r="6" stroke="white" strokeWidth="2" />
            </svg>
            
            <div className="absolute top-10 left-[40%] bg-deep-charcoal text-white px-3 py-2 rounded-lg text-[10px] shadow-xl">
              <p className="opacity-70">Oct 12</p>
              <p className="font-bold">$12,400</p>
            </div>
          </div>

          <div className="flex justify-between mt-8 border-t border-border-subtle pt-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-elegant-gold"></div>
              <span className="text-xs text-soft-slate">New Bookings</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary"></div>
              <span className="text-xs text-soft-slate">Check-ins</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gray-200"></div>
              <span className="text-xs text-soft-slate">Cancellations</span>
            </div>
          </div>
        </div>

        {/* Activity Sidebar */}
        <div className="col-span-12 lg:col-span-4 glass-card p-8 rounded-2xl">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-primary">Recent Activity</h3>
            <button 
              onClick={() => toast.info('Activity History Opening...')}
              className="text-elegant-gold text-xs font-bold hover:underline"
            >
              View All
            </button>
          </div>
          
          <div className="space-y-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex gap-4 group">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center text-primary z-10 relative">
                    <UserPlus className="w-5 h-5" />
                  </div>
                  {i < 4 && <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[1px] h-full bg-border-subtle"></div>}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-primary">Julianne Moore</p>
                  <p className="text-xs text-soft-slate">Checked-in for Room 302</p>
                  <p className="text-[10px] text-soft-slate mt-1 italic">2 mins ago</p>
                </div>
              </div>
            ))}
          </div>
          
          <button 
            onClick={() => toast.success('Task Manager Initialized')}
            className="w-full mt-10 py-3 bg-primary text-white rounded-xl font-bold text-sm hover:bg-primary/90 transition-colors"
          >
            Manage All Tasks
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
