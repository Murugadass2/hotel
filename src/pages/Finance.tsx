import React from 'react';
import { 
  Wallet, 
  ArrowUpRight, 
  ArrowDownRight, 
  DollarSign,
  CreditCard,
  History,
  TrendingUp,
  PieChart
} from 'lucide-react';

import { toast } from 'sonner';

const Finance: React.FC = () => {
  const transactions = [
    { id: 1, type: 'Income', amount: 850.00, status: 'Completed', date: 'Oct 12, 2023', user: 'Room 302 - Booking' },
    { id: 2, type: 'Income', amount: 1200.00, status: 'Completed', date: 'Oct 12, 2023', user: 'Room 105 - Suite' },
    { id: 3, type: 'Expense', amount: 350.00, status: 'Pending', date: 'Oct 11, 2023', user: 'Utility - Electricity' },
    { id: 4, type: 'Income', amount: 450.00, status: 'Completed', date: 'Oct 11, 2023', user: 'Room 201 - Checkout' },
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header>
        <h2 className="text-5xl font-bold text-primary tracking-tight">Finance Overview</h2>
        <p className="text-soft-slate text-lg mt-2">Manage your hotel's revenue and expenses in one place.</p>
      </header>

      {/* Financial Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-deep-charcoal p-8 rounded-3xl text-white relative overflow-hidden group">
          <div className="relative z-10">
            <p className="text-elegant-gold text-[10px] font-bold uppercase tracking-[0.2em] mb-4">Current Balance</p>
            <h3 className="text-4xl font-bold">$124,500.00</h3>
            <div className="mt-8 flex items-center gap-4">
               <div className="flex -space-x-2">
                 <div className="w-8 h-8 rounded-full border-2 border-deep-charcoal bg-white/10" />
                 <div className="w-8 h-8 rounded-full border-2 border-deep-charcoal bg-elegant-gold" />
               </div>
               <p className="text-xs text-white/50">Mastercard **** 8821</p>
            </div>
          </div>
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <DollarSign className="w-32 h-32" />
          </div>
        </div>

        <div className="glass-card p-8 rounded-3xl flex flex-col justify-between">
          <div className="flex justify-between items-start">
             <div className="p-3 bg-green-50 rounded-xl text-green-600">
                <ArrowUpRight className="w-6 h-6" />
             </div>
             <span className="text-green-600 text-xs font-bold">+24%</span>
          </div>
          <div>
            <p className="text-soft-slate text-[10px] font-bold uppercase tracking-widest">Monthly Income</p>
            <p className="text-3xl font-bold text-primary mt-1">$42,900</p>
          </div>
        </div>

        <div className="glass-card p-8 rounded-3xl flex flex-col justify-between">
          <div className="flex justify-between items-start">
             <div className="p-3 bg-red-50 rounded-xl text-red-600">
                <ArrowDownRight className="w-6 h-6" />
             </div>
             <span className="text-red-600 text-xs font-bold">-8%</span>
          </div>
          <div>
            <p className="text-soft-slate text-[10px] font-bold uppercase tracking-widest">Monthly Expenses</p>
            <p className="text-3xl font-bold text-primary mt-1">$12,400</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Recent Transactions */}
        <div className="col-span-12 lg:col-span-8 glass-card rounded-2xl overflow-hidden">
          <div className="p-8 border-b border-border-subtle flex justify-between items-center">
            <h3 className="text-xl font-bold text-primary">Recent Transactions</h3>
            <button 
              onClick={() => toast.info('Loading full transaction history...')}
              className="text-xs font-bold text-elegant-gold flex items-center gap-2"
            >
              <History className="w-4 h-4" /> View Full History
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-background text-soft-slate text-[10px] font-bold uppercase tracking-widest border-b border-border-subtle">
                  <th className="px-8 py-4 text-left">Recipient / Source</th>
                  <th className="px-8 py-4 text-left">Date</th>
                  <th className="px-8 py-4 text-left">Status</th>
                  <th className="px-8 py-4 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-background/50 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${tx.type === 'Income' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                          {tx.type === 'Income' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                        </div>
                        <span className="text-sm font-bold text-primary">{tx.user}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-sm text-soft-slate">{tx.date}</td>
                    <td className="px-8 py-6">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${tx.status === 'Completed' ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'}`}>
                        {tx.status}
                      </span>
                    </td>
                    <td className={`px-8 py-6 text-right font-bold text-sm ${tx.type === 'Income' ? 'text-green-600' : 'text-red-600'}`}>
                      {tx.type === 'Income' ? '+' : '-'}${tx.amount.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Categories / Stats */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
           <div className="glass-card p-8 rounded-2xl">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-primary">Revenue Split</h3>
                <PieChart className="w-5 h-5 text-elegant-gold" />
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                   <div className="flex items-center gap-2">
                     <div className="w-2 h-2 rounded-full bg-elegant-gold" />
                     <span className="text-xs text-soft-slate">Room Booking</span>
                   </div>
                   <span className="text-xs font-bold text-primary">75%</span>
                </div>
                <div className="w-full h-1.5 bg-background rounded-full overflow-hidden">
                   <div className="h-full bg-elegant-gold" style={{ width: '75%' }} />
                </div>

                <div className="flex justify-between items-center mt-4">
                   <div className="flex items-center gap-2">
                     <div className="w-2 h-2 rounded-full bg-primary" />
                     <span className="text-xs text-soft-slate">Services</span>
                   </div>
                   <span className="text-xs font-bold text-primary">15%</span>
                </div>
                <div className="w-full h-1.5 bg-background rounded-full overflow-hidden">
                   <div className="h-full bg-primary" style={{ width: '15%' }} />
                </div>

                <div className="flex justify-between items-center mt-4">
                   <div className="flex items-center gap-2">
                     <div className="w-2 h-2 rounded-full bg-gray-300" />
                     <span className="text-xs text-soft-slate">Others</span>
                   </div>
                   <span className="text-xs font-bold text-primary">10%</span>
                </div>
                <div className="w-full h-1.5 bg-background rounded-full overflow-hidden">
                   <div className="h-full bg-gray-300" style={{ width: '10%' }} />
                </div>
              </div>
           </div>

           <div className="glass-card p-8 rounded-2xl bg-elegant-gold/5 border-elegant-gold/20">
              <div className="flex items-center gap-3 mb-4">
                 <TrendingUp className="w-6 h-6 text-elegant-gold" />
                 <h3 className="font-bold text-primary">Financial Tip</h3>
              </div>
              <p className="text-sm text-soft-slate leading-relaxed">
                Your revenue from premium suites is up by 15% this week. Consider promoting the upgrade package to checking-in guests.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Finance;
