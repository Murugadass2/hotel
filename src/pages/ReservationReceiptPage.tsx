import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  User,
  Phone,
  Mail,
  Calendar,
  Home,
  Users,
  Clock,
  CreditCard,
  Calculator,
  Printer,
  Download,
  CheckCircle2,
  X,
  Save
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import ReservationReceipt from '../components/ReservationReceipt';

const roomTypes = ['Standard Room', 'Deluxe Room', 'Triple Room'];

const ReservationReceiptPage: React.FC = () => {
  const navigate = useNavigate();
  const [showPreview, setShowPreview] = useState(false);

  const [formData, setFormData] = useState({
    guestName: '',
    guestPhone: '',
    guestEmail: '',
    roomType: 'Deluxe Room',
    numRooms: 1,
    checkIn: '',
    checkOut: '',
    adults: 1,
    children: 0,
    totalTariff: 0,
    advance: 0,
    checkInTime: '12:00 Noon',
    checkOutTime: '11:00 A.M',
  });

  const balanceDue = useMemo(() => {
    return Math.max(0, formData.totalTariff - formData.advance);
  }, [formData.totalTariff, formData.advance]);

  const receiptData = {
    ...formData,
    balanceDue,
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.guestName || !formData.guestPhone || !formData.checkIn || !formData.checkOut) {
      toast.error('Please fill in all required fields (Name, Phone, Check-in, Check-out).');
      return;
    }
    setShowPreview(true);
    toast.success('Receipt generated! Click Print or Download to save.');
  };

  const setField = (field: string, value: string | number) =>
    setFormData(prev => ({ ...prev, [field]: value }));

  const inputCls =
    'w-full bg-background border-none rounded-xl py-3.5 px-5 text-sm focus:ring-2 focus:ring-elegant-gold transition-all font-medium';
  const labelCls = 'text-[10px] font-bold text-soft-slate uppercase tracking-widest';

  return (
    <div className="min-h-screen pb-20 animate-in fade-in duration-700">
      {/* Sticky Header */}
      <header className="flex justify-between items-center mb-8 sticky top-0 bg-background/90 backdrop-blur-md py-4 z-20 border-b border-border-subtle px-2">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-white rounded-full transition-colors border border-border-subtle"
          >
            <ArrowLeft className="w-5 h-5 text-primary" />
          </button>
          <div>
            <h2 className="text-2xl font-black text-primary tracking-tight">Reservation Receipt</h2>
            <p className="text-xs font-bold text-soft-slate uppercase tracking-widest mt-0.5">
              Quick Booking Confirmation Generator
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowPreview(!showPreview)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
              showPreview
                ? 'bg-elegant-gold text-deep-charcoal'
                : 'bg-white border border-border-subtle text-primary'
            }`}
          >
            {showPreview ? <X className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
            {showPreview ? 'Close Preview' : 'Preview Receipt'}
          </button>
          <button
            form="receipt-form"
            type="submit"
            className="flex items-center gap-2 px-7 py-2.5 bg-primary text-white rounded-xl font-bold text-sm shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform"
          >
            <Save className="w-4 h-4 text-elegant-gold" />
            Generate Receipt
          </button>
        </div>
      </header>

      <div className={`grid grid-cols-1 ${showPreview ? 'lg:grid-cols-2' : 'max-w-3xl mx-auto'} gap-10 transition-all duration-500`}>

        {/* ===== FORM ===== */}
        <section className="glass-card p-8 rounded-[2.5rem] border border-border-subtle shadow-2xl">
          <form id="receipt-form" onSubmit={handleSave} className="space-y-8">

            {/* Guest Details */}
            <div className="space-y-5">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                <User className="w-4 h-4 text-elegant-gold" />
                <h3 className="text-xs font-black text-primary uppercase tracking-widest">Guest Details</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className={labelCls}>Guest Full Name *</label>
                  <input
                    type="text" required
                    placeholder="e.g. Gopi Kumar"
                    className={inputCls}
                    value={formData.guestName}
                    onChange={e => setField('guestName', e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className={labelCls}>Phone Number *</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-slate w-4 h-4" />
                    <input
                      type="tel" required
                      placeholder="+91 00000 00000"
                      className={`${inputCls} pl-11`}
                      value={formData.guestPhone}
                      onChange={e => setField('guestPhone', e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-1.5 md:col-span-2">
                  <label className={labelCls}>Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-slate w-4 h-4" />
                    <input
                      type="email"
                      placeholder="e.g. gopi@example.com"
                      className={`${inputCls} pl-11`}
                      value={formData.guestEmail}
                      onChange={e => setField('guestEmail', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Stay Information */}
            <div className="space-y-5">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                <Calendar className="w-4 h-4 text-elegant-gold" />
                <h3 className="text-xs font-black text-primary uppercase tracking-widest">Stay Information</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Check-in Date */}
                <div className="space-y-1.5">
                  <label className={labelCls}>Check-In Date *</label>
                  <input
                    type="date" required
                    className={inputCls}
                    value={formData.checkIn}
                    onChange={e => setField('checkIn', e.target.value)}
                  />
                </div>
                {/* Check-out Date */}
                <div className="space-y-1.5">
                  <label className={labelCls}>Check-Out Date *</label>
                  <input
                    type="date" required
                    className={inputCls}
                    value={formData.checkOut}
                    onChange={e => setField('checkOut', e.target.value)}
                  />
                </div>
                {/* Check-in Time */}
                <div className="space-y-1.5">
                  <label className={labelCls}>Check-In Time</label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-slate w-4 h-4" />
                    <input
                      type="text"
                      placeholder="12:00 Noon"
                      className={`${inputCls} pl-11`}
                      value={formData.checkInTime}
                      onChange={e => setField('checkInTime', e.target.value)}
                    />
                  </div>
                </div>
                {/* Check-out Time */}
                <div className="space-y-1.5">
                  <label className={labelCls}>Check-Out Time</label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-slate w-4 h-4" />
                    <input
                      type="text"
                      placeholder="11:00 A.M"
                      className={`${inputCls} pl-11`}
                      value={formData.checkOutTime}
                      onChange={e => setField('checkOutTime', e.target.value)}
                    />
                  </div>
                </div>
                {/* Room Type */}
                <div className="space-y-1.5">
                  <label className={labelCls}>Room Type</label>
                  <div className="relative">
                    <Home className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-slate w-4 h-4" />
                    <select
                      className={`${inputCls} pl-11 appearance-none font-bold text-primary`}
                      value={formData.roomType}
                      onChange={e => setField('roomType', e.target.value)}
                    >
                      {roomTypes.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
                {/* No. of Rooms */}
                <div className="space-y-1.5">
                  <label className={labelCls}>No. of Rooms</label>
                  <input
                    type="number" min="1"
                    className={`${inputCls} font-bold`}
                    value={formData.numRooms}
                    onChange={e => setField('numRooms', parseInt(e.target.value) || 1)}
                  />
                </div>
              </div>
            </div>

            {/* Guest Count */}
            <div className="space-y-5">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                <Users className="w-4 h-4 text-elegant-gold" />
                <h3 className="text-xs font-black text-primary uppercase tracking-widest">Number of Guests</h3>
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className={labelCls}>Adults</label>
                  <input
                    type="number" min="1"
                    className={`${inputCls} font-bold`}
                    value={formData.adults}
                    onChange={e => setField('adults', parseInt(e.target.value) || 1)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className={labelCls}>Kids (Below 10 yrs)</label>
                  <input
                    type="number" min="0"
                    className={`${inputCls} font-bold`}
                    value={formData.children}
                    onChange={e => setField('children', parseInt(e.target.value) || 0)}
                  />
                </div>
              </div>
            </div>

            {/* Financial Details */}
            <div className="space-y-5">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                <CreditCard className="w-4 h-4 text-elegant-gold" />
                <h3 className="text-xs font-black text-primary uppercase tracking-widest">Payment Details</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className={labelCls}>Total Tariff (₹)</label>
                  <input
                    type="number" min="0"
                    className={`${inputCls} font-bold text-primary`}
                    value={formData.totalTariff || ''}
                    placeholder="e.g. 2500"
                    onChange={e => setField('totalTariff', parseInt(e.target.value) || 0)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className={labelCls}>Advance Received (₹)</label>
                  <input
                    type="number" min="0"
                    className={`${inputCls} font-bold text-green-700`}
                    value={formData.advance || ''}
                    placeholder="e.g. 500"
                    onChange={e => setField('advance', parseInt(e.target.value) || 0)}
                  />
                </div>
              </div>
            </div>

            {/* Auto Summary */}
            <div className="bg-primary p-6 rounded-2xl text-white space-y-3 shadow-xl shadow-primary/20 border border-white/10">
              <div className="flex items-center gap-2 mb-1">
                <Calculator className="w-4 h-4 text-elegant-gold" />
                <p className="text-[10px] font-bold text-elegant-gold uppercase tracking-widest">Auto-Calculation</p>
              </div>
              <div className="flex justify-between items-center text-sm border-b border-white/10 pb-2">
                <span className="text-white/60">Total Tariff:</span>
                <span className="font-black text-lg">₹ {formData.totalTariff.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-sm border-b border-white/10 pb-2">
                <span className="text-white/60">Advance Received:</span>
                <span className="font-black text-lg text-green-400">₹ {formData.advance.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-lg pt-1">
                <span className="text-elegant-gold font-black uppercase tracking-widest text-xs">Balance Due @ Hotel:</span>
                <span className="font-black text-2xl text-elegant-gold">₹ {balanceDue.toLocaleString()}</span>
              </div>
            </div>

          </form>
        </section>

        {/* ===== PREVIEW ===== */}
        {showPreview && (
          <section className="sticky top-28 h-fit lg:max-h-[calc(100vh-160px)] overflow-y-auto pr-1 scrollbar-hide">
            <div className="flex items-center justify-between mb-4 bg-white/60 p-4 rounded-2xl backdrop-blur-sm border border-border-subtle">
              <div>
                <h3 className="text-sm font-black text-primary uppercase">Receipt Preview</h3>
                <p className="text-[10px] font-bold text-soft-slate">Exactly as it will appear when printed</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => window.print()}
                  className="p-2 bg-white rounded-lg hover:bg-gray-50 transition-colors border border-border-subtle shadow-sm"
                  title="Print Receipt"
                >
                  <Printer className="w-4 h-4 text-primary" />
                </button>
                <button
                  className="p-2 bg-white rounded-lg hover:bg-gray-50 transition-colors border border-border-subtle shadow-sm"
                  title="Download PDF"
                >
                  <Download className="w-4 h-4 text-primary" />
                </button>
              </div>
            </div>
            <ReservationReceipt data={receiptData} />
          </section>
        )}
      </div>

      {/* Mobile FAB */}
      {!showPreview && (
        <button
          onClick={() => { if (formData.guestName && formData.checkIn) setShowPreview(true); else toast.warning('Fill in Name and Check-in date first.'); }}
          className="lg:hidden fixed bottom-8 right-8 w-16 h-16 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center z-50 border-4 border-white"
        >
          <CheckCircle2 className="w-8 h-8 text-elegant-gold" />
        </button>
      )}
    </div>
  );
};

export default ReservationReceiptPage;
