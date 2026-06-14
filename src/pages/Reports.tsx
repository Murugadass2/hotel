import React from 'react';
import { 
  BarChart, 
  LineChart, 
  Download, 
  Filter,
  Calendar,
  Layers,
  Activity,
  ArrowUpRight
} from 'lucide-react';

import { toast } from 'sonner';

const Reports: React.FC = () => {
  const handleGenerateAudit = () => {
    toast.promise(new Promise(res => setTimeout(res, 2000)), {
      loading: 'Analyzing financial data for audit...',
      success: 'Comprehensive Audit Report Generated',
      error: 'Audit failed to generate'
    });
  };
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-5xl font-bold text-primary tracking-tight">Analytics & Reports</h2>
          <p className="text-soft-slate text-lg mt-2">Deep dive into your hotel's performance metrics.</p>
        </div>
        <div className="flex gap-3">
           <button 
             onClick={() => toast.info('Filtering report for the current year...')}
             className="flex items-center gap-2 px-6 py-3 bg-white border border-soft-slate/20 rounded-xl font-bold text-sm text-soft-slate hover:border-elegant-gold"
           >
              <Calendar className="w-4 h-4" /> This Year
           </button>
           <button 
             onClick={handleGenerateAudit}
             className="flex items-center gap-2 px-6 py-3 bg-deep-charcoal text-white rounded-xl font-bold text-sm hover:scale-[1.02] transition-transform"
           >
              <Download className="w-4 h-4" /> Generate Audit
           </button>
        </div>
      </header>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
         {[
           { label: 'Avg Daily Rate', value: '$240', change: '+5.4%' },
           { label: 'RevPAR', value: '$196', change: '+3.2%' },
           { label: 'Guest Satisfaction', value: '4.8/5', change: '+0.4%' },
           { label: 'Loyalty Rate', value: '28%', change: '+12%' },
         ].map((stat, i) => (
           <div key={i} className="glass-card p-6 rounded-2xl">
              <p className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">{stat.label}</p>
              <div className="flex items-end justify-between mt-2">
                 <p className="text-2xl font-bold text-primary">{stat.value}</p>
                 <span className="text-green-600 text-xs font-bold flex items-center">
                    <ArrowUpRight className="w-3 h-3" /> {stat.change}
                 </span>
              </div>
           </div>
         ))}
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Main Chart Placeholder */}
        <div className="col-span-12 lg:col-span-9 glass-card p-10 rounded-3xl min-h-[500px] flex flex-col">
           <div className="flex justify-between items-center mb-10">
              <div className="flex gap-8">
                 <button className="text-primary font-bold border-b-2 border-elegant-gold pb-2">Occupancy Rate</button>
                 <button className="text-soft-slate hover:text-primary transition-colors pb-2">Revenue Growth</button>
                 <button className="text-soft-slate hover:text-primary transition-colors pb-2">Booking Flow</button>
              </div>
              <div className="flex gap-2">
                 <button className="p-2 bg-background rounded-lg text-primary"><Activity className="w-4 h-4" /></button>
                 <button className="p-2 hover:bg-background rounded-lg text-soft-slate"><Layers className="w-4 h-4" /></button>
              </div>
           </div>
           
           <div className="flex-1 flex items-center justify-center border-t border-border-subtle pt-10">
              <div className="w-full h-64 flex items-end gap-4 px-4">
                 {[40, 70, 45, 90, 65, 80, 50, 85, 60, 75, 40, 95].map((h, i) => (
                    <div key={i} className="flex-1 group relative">
                       <div 
                         className="w-full bg-elegant-gold/20 rounded-t-lg group-hover:bg-elegant-gold transition-all duration-500" 
                         style={{ height: `${h}%` }}
                       />
                       <div className="absolute -bottom-6 left-0 w-full text-center text-[10px] text-soft-slate font-bold">
                          {['J','F','M','A','M','J','J','A','S','O','N','D'][i]}
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Top Channels */}
        <div className="col-span-12 lg:col-span-3 space-y-6">
           <div className="glass-card p-8 rounded-2xl">
              <h3 className="font-bold text-primary mb-6">Booking Channels</h3>
              <div className="space-y-6">
                 {[
                   { name: 'Direct Website', value: 45, color: '#D4AF37' },
                   { name: 'Booking.com', value: 30, color: '#002155' },
                   { name: 'AirBnB', value: 15, color: '#64748B' },
                   { name: 'Walk-ins', value: 10, color: '#E2E8F0' },
                 ].map((item, i) => (
                   <div key={i}>
                      <div className="flex justify-between text-xs mb-2">
                         <span className="text-soft-slate font-medium">{item.name}</span>
                         <span className="text-primary font-bold">{item.value}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-background rounded-full">
                         <div className="h-full rounded-full" style={{ width: `${item.value}%`, backgroundColor: item.color }} />
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           <div className="p-8 rounded-2xl bg-primary text-white">
              <h3 className="font-bold mb-2">Insight</h3>
              <p className="text-xs text-white/70 leading-relaxed">
                Direct bookings have increased by 12% compared to last period, reducing commission costs by $2.4k.
              </p>
              <button className="mt-4 text-xs font-bold text-elegant-gold flex items-center gap-1">
                Explore Direct Marketing <ArrowUpRight className="w-3 h-3" />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
