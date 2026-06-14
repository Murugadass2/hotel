import React, { useState } from 'react';
import { 
  Receipt, 
  ArrowRight, 
  Download, 
  Printer, 
  CreditCard, 
  MoreVertical,
  Search,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileText
} from 'lucide-react';
import { toast } from 'sonner';
import Modal from '../components/Modal';

const Invoices: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);

  const handleSummary = () => {
    setIsSummaryOpen(true);
    toast.info('Generalizing Invoice Summary...');
  };
  const invoices = [
    { id: 'INV-8821', client: 'Alexander Wright', date: 'Oct 24, 2023', amount: 850.00, status: 'Paid', method: 'MasterCard' },
    { id: 'INV-8822', client: 'Elena Rossi', date: 'Oct 24, 2023', amount: 1200.00, status: 'Pending', method: 'Visa' },
    { id: 'INV-8823', client: 'Marcus Thorne', date: 'Oct 23, 2023', amount: 450.00, status: 'Overdue', method: 'Amex' },
    { id: 'INV-8824', client: 'Jane Cooper', date: 'Oct 22, 2023', amount: 2400.00, status: 'Paid', method: 'Bank Transfer' },
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-5xl font-bold text-primary tracking-tight">Billing & Invoices</h2>
          <p className="text-soft-slate text-lg mt-2">Track revenue collection and outstanding payments.</p>
        </div>
        <div className="flex gap-4">
           <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-slate w-4 h-4" />
              <input 
                type="text" 
                placeholder="Find invoice #..."
                className="bg-white border border-border-subtle rounded-xl py-3 pl-12 pr-6 text-sm focus:ring-2 focus:ring-elegant-gold transition-all"
              />
           </div>
           <button 
             onClick={handleSummary}
             className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-bold text-sm"
           >
             <Download className="w-5 h-5" />
             Monthly Summary
           </button>
        </div>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
         <div className="glass-card p-8 rounded-3xl">
            <CheckCircle2 className="w-8 h-8 text-green-600 mb-4" />
            <p className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Total Collected</p>
            <p className="text-3xl font-bold text-primary mt-1">$42,900</p>
         </div>
         <div className="glass-card p-8 rounded-3xl">
            <Clock className="w-8 h-8 text-yellow-600 mb-4" />
            <p className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Pending Payment</p>
            <p className="text-3xl font-bold text-primary mt-1">$12,400</p>
         </div>
         <div className="glass-card p-8 rounded-3xl border-red-100">
            <AlertCircle className="w-8 h-8 text-red-600 mb-4" />
            <p className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Overdue</p>
            <p className="text-3xl font-bold text-red-600 mt-1">$2,100</p>
         </div>
         <div className="glass-card p-8 rounded-3xl bg-primary text-white">
            <CreditCard className="w-8 h-8 text-elegant-gold mb-4" />
            <p className="text-[10px] font-bold text-elegant-gold uppercase tracking-widest">Digital Payouts</p>
            <p className="text-3xl font-bold mt-1">94%</p>
         </div>
      </div>

      <div className="glass-card rounded-[2.5rem] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-background text-soft-slate text-[10px] font-bold uppercase tracking-widest border-b border-border-subtle">
                <th className="px-8 py-6 text-left">Invoice ID</th>
                <th className="px-8 py-6 text-left">Customer</th>
                <th className="px-8 py-6 text-left">Billing Date</th>
                <th className="px-8 py-6 text-left">Amount</th>
                <th className="px-8 py-6 text-left">Payment Status</th>
                <th className="px-8 py-6 text-left">Method</th>
                <th className="px-8 py-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-background/20 transition-colors group">
                  <td className="px-8 py-8">
                     <span className="text-xs font-bold font-mono px-3 py-1 bg-background rounded-lg border border-border-subtle">
                        {inv.id}
                     </span>
                  </td>
                  <td className="px-8 py-8">
                     <p className="text-sm font-bold text-primary">{inv.client}</p>
                  </td>
                  <td className="px-8 py-8">
                     <div className="flex items-center gap-2 text-xs text-soft-slate font-medium">
                        <Clock className="w-4 h-4" /> {inv.date}
                     </div>
                  </td>
                  <td className="px-8 py-8">
                     <p className="text-sm font-bold text-primary">${inv.amount.toLocaleString()}</p>
                  </td>
                  <td className="px-8 py-8">
                     <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase ${
                        inv.status === 'Paid' ? 'bg-green-50 text-green-600' : 
                        inv.status === 'Pending' ? 'bg-yellow-50 text-yellow-600' : 
                        'bg-red-50 text-red-600'
                     }`}>
                        {inv.status}
                     </span>
                  </td>
                  <td className="px-8 py-8">
                     <div className="flex items-center gap-2 text-xs text-soft-slate font-bold">
                        <CreditCard className="w-4 h-4" /> {inv.method}
                     </div>
                  </td>
                  <td className="px-8 py-8 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                       <button className="p-2 text-soft-slate hover:text-primary hover:bg-background rounded-lg transition-all" title="View"><ArrowRight className="w-4 h-4" /></button>
                       <button className="p-2 text-soft-slate hover:text-primary hover:bg-background rounded-lg transition-all" title="Print"><Printer className="w-4 h-4" /></button>
                       <button className="p-2 text-soft-slate hover:text-primary hover:bg-background rounded-lg transition-all" title="Download"><Download className="w-4 h-4" /></button>
                       <button className="p-2 text-soft-slate hover:text-primary hover:bg-background rounded-lg transition-all" title="Settings"><MoreVertical className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-10 bg-background/50 border-t border-border-subtle flex justify-between items-center">
           <div className="text-sm text-soft-slate">
              Showing <span className="font-bold text-primary">{(currentPage - 1) * 4 + 1} - {currentPage * 4}</span> of <span className="font-bold text-primary">248</span> Active Invoices
           </div>
           <div className="flex gap-2">
              <button 
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="px-6 py-2 border border-border-subtle rounded-xl text-xs font-bold text-soft-slate hover:bg-white hover:text-primary transition-all disabled:opacity-30 disabled:hover:bg-transparent"
              >
                Previous
              </button>
              <button 
                onClick={() => setCurrentPage(prev => prev + 1)}
                className="px-6 py-2 border border-border-subtle rounded-xl text-xs font-bold text-primary bg-white shadow-sm hover:bg-background transition-all"
              >
                Next
              </button>
           </div>
        </div>
      </div>
      <Modal 
        isOpen={isSummaryOpen} 
        onClose={() => setIsSummaryOpen(false)} 
        title="Monthly Billing Summary"
      >
        <div className="space-y-6">
           <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-background rounded-2xl border border-border-subtle">
                 <p className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Invoices Issued</p>
                 <p className="text-2xl font-bold text-primary mt-1">248</p>
              </div>
              <div className="p-6 bg-background rounded-2xl border border-border-subtle">
                 <p className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Net Revenue</p>
                 <p className="text-2xl font-bold text-green-600 mt-1">$142,500</p>
              </div>
           </div>
           
           <div className="space-y-3">
              <h4 className="text-sm font-bold text-primary">Revenue by Stream</h4>
              {[
                { label: 'Room Bookings', value: '$120k', percent: 85 },
                { label: 'Food & Beverage', value: '$15k', percent: 10 },
                { label: 'Spa & Wellness', value: '$7.5k', percent: 5 },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-background/50 rounded-xl">
                   <div className="flex items-center gap-3">
                      <FileText className="w-4 h-4 text-elegant-gold" />
                      <span className="text-xs font-bold text-primary">{item.label}</span>
                   </div>
                   <span className="text-xs font-bold text-soft-slate">{item.value}</span>
                </div>
              ))}
           </div>

           <button 
             onClick={() => {
               toast.success('Summary Report Exported (PDF)');
               setIsSummaryOpen(false);
             }}
             className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-lg hover:scale-[1.02] transition-transform"
           >
             Download Full PDF Report
           </button>
        </div>
      </Modal>
    </div>
  );
};

export default Invoices;
