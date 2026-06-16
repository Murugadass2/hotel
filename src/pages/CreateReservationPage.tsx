import React, { useState, useEffect, useMemo } from 'react';
import { 
  ArrowLeft, 
  Save, 
  Printer, 
  Download, 
  User, 
  Phone, 
  Calendar, 
  Home, 
  CheckCircle2, 
  Coffee,
  X,
  CreditCard,
  Calculator,
  Mail,
  PlusSquare
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import InvoiceDocument from '../components/InvoiceDocument';

const CreateReservationPage: React.FC = () => {
  const navigate = useNavigate();
  const [showPreview, setShowPreview] = useState(false);

  const [formData, setFormData] = useState({
    guestName: '',
    guestPhone: '',
    guestEmail: '',
    checkIn: '',
    checkOut: '',
    adults: 1,
    children: 0,
    numRooms: 1,
    roomType: 'Deluxe Room',
    roomNo: '',
    breakfast: true,
    extraBed: false,
    rate: 2500,
    foodBill: 0,
    advance: 0,
    status: 'Booked',
    bookedBy: 'Manager',
  });

  // Derived data
  const nights = useMemo(() => {
    if (!formData.checkIn || !formData.checkOut) return 0;
    const start = new Date(formData.checkIn);
    const end = new Date(formData.checkOut);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1; // Default to 1 if same day
  }, [formData.checkIn, formData.checkOut]);

  const netPay = useMemo(() => {
    const extraBedCharge = formData.extraBed ? 500 : 0; // Standard extra bed charge
    return (formData.rate * nights) + formData.foodBill + extraBedCharge;
  }, [formData.rate, nights, formData.foodBill, formData.extraBed]);

  const balanceDue = useMemo(() => {
    return netPay - formData.advance;
  }, [netPay, formData.advance]);

  const invoiceData = {
    ...formData,
    nights,
    netPay,
    balanceDue
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.promise(new Promise(res => setTimeout(res, 1000)), {
      loading: 'Saving reservation...',
      success: () => {
        navigate('/reservations');
        return 'Booking saved successfully!';
      },
      error: 'Error saving'
    });
  };

  const roomTypes = [
    'Standard Room',
    'Deluxe Room',
    'Triple Room'
  ];

  return (
    <div className="min-h-screen pb-20 animate-in fade-in duration-700">
      <header className="flex justify-between items-center mb-8 sticky top-0 bg-background/80 backdrop-blur-md py-4 z-10 border-b border-border-subtle px-2">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-white rounded-full transition-colors border border-border-subtle"
          >
            <ArrowLeft className="w-5 h-5 text-primary" />
          </button>
          <div>
            <h2 className="text-3xl font-black text-primary tracking-tight">Create Booking</h2>
            <p className="text-xs font-bold text-soft-slate uppercase tracking-widest mt-1">Invoice Generator & Reservation Management</p>
          </div>
        </div>
        <div className="flex gap-3">
           <button 
             onClick={() => setShowPreview(!showPreview)}
             className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all ${showPreview ? 'bg-elegant-gold text-deep-charcoal' : 'bg-white border border-border-subtle text-primary'}`}
           >
              {showPreview ? <X className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
              {showPreview ? 'Close Preview' : 'Live Preview'}
           </button>
           <button 
             form="reservation-form"
             type="submit"
             className="flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-xl font-bold text-sm shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform"
           >
              <Save className="w-4 h-4 text-elegant-gold" />
              Save Booking
           </button>
        </div>
      </header>

      <div className={`grid grid-cols-1 ${showPreview ? 'lg:grid-cols-2' : 'max-w-4xl mx-auto'} gap-12 transition-all duration-500`}>
        {/* Form Section */}
        <section className="glass-card p-10 rounded-[2.5rem] border border-border-subtle shadow-2xl">
          <form id="reservation-form" onSubmit={handleSave} className="space-y-8">
            
            {/* Guest Info */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                 <User className="w-4 h-4 text-elegant-gold" />
                 <h3 className="text-sm font-black text-primary uppercase tracking-widest">Guest Details</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Guest Full Name</label>
                  <input 
                    type="text" required
                    placeholder="e.g. Alexander Wright"
                    className="w-full bg-background border-none rounded-xl py-4 px-6 text-sm focus:ring-2 focus:ring-elegant-gold"
                    value={formData.guestName}
                    onChange={e => setFormData({...formData, guestName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-slate w-4 h-4" />
                    <input 
                      type="tel" required
                      placeholder="+91 00000 00000"
                      className="w-full bg-background border-none rounded-xl py-4 pl-12 pr-6 text-sm focus:ring-2 focus:ring-elegant-gold"
                      value={formData.guestPhone}
                      onChange={e => setFormData({...formData, guestPhone: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-slate w-4 h-4" />
                    <input 
                      type="email"
                      placeholder="e.g. alex@example.com"
                      className="w-full bg-background border-none rounded-xl py-4 pl-12 pr-6 text-sm focus:ring-2 focus:ring-elegant-gold"
                      value={formData.guestEmail}
                      onChange={e => setFormData({...formData, guestEmail: e.target.value})}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Dates & Rooms */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                 <Calendar className="w-4 h-4 text-elegant-gold" />
                 <h3 className="text-sm font-black text-primary uppercase tracking-widest">Stay Information</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Check-In</label>
                  <input 
                    type="date" required
                    className="w-full bg-background border-none rounded-xl py-4 px-6 text-sm focus:ring-2 focus:ring-elegant-gold"
                    value={formData.checkIn}
                    onChange={e => setFormData({...formData, checkIn: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Check-Out</label>
                  <input 
                    type="date" required
                    className="w-full bg-background border-none rounded-xl py-4 px-6 text-sm focus:ring-2 focus:ring-elegant-gold"
                    value={formData.checkOut}
                    onChange={e => setFormData({...formData, checkOut: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-3 gap-4 md:col-span-2">
                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Rooms</label>
                      <input 
                        type="number" min="1"
                        className="w-full bg-background border-none rounded-xl py-4 px-6 text-sm focus:ring-2 focus:ring-elegant-gold font-bold"
                        value={formData.numRooms}
                        onChange={e => setFormData({...formData, numRooms: parseInt(e.target.value) || 1})}
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Adults</label>
                      <input 
                        type="number" min="1"
                        className="w-full bg-background border-none rounded-xl py-4 px-6 text-sm focus:ring-2 focus:ring-elegant-gold font-bold"
                        value={formData.adults}
                        onChange={e => setFormData({...formData, adults: parseInt(e.target.value) || 1})}
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Children</label>
                      <input 
                        type="number" min="0"
                        className="w-full bg-background border-none rounded-xl py-4 px-6 text-sm focus:ring-2 focus:ring-elegant-gold font-bold"
                        value={formData.children}
                        onChange={e => setFormData({...formData, children: parseInt(e.target.value) || 0})}
                      />
                   </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Room Type</label>
                  <select 
                    className="w-full bg-background border-none rounded-xl py-4 px-6 text-sm focus:ring-2 focus:ring-elegant-gold appearance-none font-bold text-primary"
                    value={formData.roomType}
                    onChange={e => setFormData({...formData, roomType: e.target.value})}
                  >
                    {roomTypes.map(type => <option key={type} value={type}>{type}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Room Number</label>
                  <div className="relative">
                    <Home className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-slate w-4 h-4" />
                    <input 
                      type="text" placeholder="e.g. 101, 102"
                      className="w-full bg-background border-none rounded-xl py-4 pl-12 pr-6 text-sm focus:ring-2 focus:ring-elegant-gold font-bold"
                      value={formData.roomNo}
                      onChange={e => setFormData({...formData, roomNo: e.target.value})}
                    />
                  </div>
                </div>
                <div className="md:col-span-2 space-y-4">
                  <div className="flex items-center justify-between p-4 bg-background rounded-xl border border-border-subtle">
                    <div className="flex items-center gap-3">
                        <Coffee className="w-5 h-5 text-elegant-gold" />
                        <div>
                          <p className="text-xs font-black text-primary">Include Breakfast</p>
                          <p className="text-[10px] text-soft-slate font-bold uppercase tracking-widest">Complementary for all guests</p>
                        </div>
                    </div>
                    <button 
                      type="button"
                      onClick={() => setFormData({...formData, breakfast: !formData.breakfast})}
                      className={`w-12 h-6 rounded-full transition-colors relative ${formData.breakfast ? 'bg-elegant-gold' : 'bg-gray-300'}`}
                    >
                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${formData.breakfast ? 'right-1' : 'left-1'}`} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-background rounded-xl border border-border-subtle">
                    <div className="flex items-center gap-3">
                        <PlusSquare className="w-5 h-5 text-elegant-gold" />
                        <div>
                          <p className="text-xs font-black text-primary">Extra Bed Option</p>
                          <p className="text-[10px] text-soft-slate font-bold uppercase tracking-widest">Add extra bed for current room</p>
                        </div>
                    </div>
                    <button 
                      type="button"
                      onClick={() => setFormData({...formData, extraBed: !formData.extraBed})}
                      className={`w-12 h-6 rounded-full transition-colors relative ${formData.extraBed ? 'bg-elegant-gold' : 'bg-gray-300'}`}
                    >
                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${formData.extraBed ? 'right-1' : 'left-1'}`} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Financial Details */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                 <CreditCard className="w-4 h-4 text-elegant-gold" />
                 <h3 className="text-sm font-black text-primary uppercase tracking-widest">Financial Details</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Nightly Rate (₹)</label>
                    <input 
                      type="number"
                      className="w-full bg-background border-none rounded-xl py-4 px-6 text-sm focus:ring-2 focus:ring-elegant-gold font-bold text-primary"
                      value={formData.rate}
                      onChange={e => setFormData({...formData, rate: parseInt(e.target.value) || 0})}
                    />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Food Bill (₹)</label>
                    <input 
                      type="number"
                      className="w-full bg-background border-none rounded-xl py-4 px-6 text-sm focus:ring-2 focus:ring-elegant-gold font-bold text-primary"
                      value={formData.foodBill}
                      onChange={e => setFormData({...formData, foodBill: parseInt(e.target.value) || 0})}
                    />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Advance Paid (₹)</label>
                    <input 
                      type="number"
                      className="w-full bg-background border-none rounded-xl py-4 px-6 text-sm focus:ring-2 focus:ring-elegant-gold font-bold text-green-600"
                      value={formData.advance}
                      onChange={e => setFormData({...formData, advance: parseInt(e.target.value) || 0})}
                    />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-soft-slate uppercase tracking-widest">Booking Source / Source</label>
                    <input 
                      type="text"
                      className="w-full bg-background border-none rounded-xl py-4 px-6 text-sm focus:ring-2 focus:ring-elegant-gold font-bold"
                      value={formData.bookedBy}
                      onChange={e => setFormData({...formData, bookedBy: e.target.value})}
                    />
                 </div>
              </div>
            </div>

            {/* Live Calculation Summary */}
            <div className="bg-primary p-8 rounded-[2rem] text-white space-y-4 shadow-xl shadow-primary/20 border border-white/10">
               <div className="flex items-center gap-2 mb-2">
                  <Calculator className="w-4 h-4 text-elegant-gold" />
                  <p className="text-[10px] font-bold text-elegant-gold uppercase tracking-widest">Auto-Calculation Summary</p>
               </div>
               <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm border-b border-white/10 pb-3">
                     <span className="text-white/60 font-medium">Nights:</span>
                     <span className="font-black text-xl">{nights}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm border-b border-white/10 pb-3">
                     <span className="text-white/60 font-medium">Net Pay (Rate × Nights + Food):</span>
                     <span className="font-black text-xl">₹ {netPay.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg pt-2">
                     <span className="text-elegant-gold font-black uppercase tracking-widest text-xs">Amt 2 B Paid @ Hotel:</span>
                     <span className="font-black text-3xl text-elegant-gold">₹ {balanceDue.toLocaleString()}</span>
                  </div>
               </div>
            </div>
          </form>
        </section>

        {/* Live Preview Section */}
        {showPreview && (
          <section className="sticky top-28 h-fit lg:max-h-[calc(100vh-160px)] overflow-y-auto pr-4 scrollbar-hide">
            <div className="flex items-center justify-between mb-4 bg-white/50 p-4 rounded-2xl backdrop-blur-sm border border-border-subtle">
               <div>
                  <h3 className="text-sm font-black text-primary uppercase">Invoice Preview</h3>
                  <p className="text-[10px] font-bold text-soft-slate">Exactly as it will appear when printed</p>
               </div>
               <div className="flex gap-2">
                  <button 
                    onClick={() => window.print()}
                    className="p-2 bg-white rounded-lg hover:bg-gray-50 transition-colors border border-border-subtle shadow-sm"
                    title="Print Invoice"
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
            <InvoiceDocument data={invoiceData} />
          </section>
        )}
      </div>

      {/* Responsive Overlay for Mobile Preview */}
      {!showPreview && (
        <button 
          onClick={() => setShowPreview(true)}
          className="lg:hidden fixed bottom-8 right-8 w-16 h-16 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center animate-bounce z-50 border-4 border-white"
        >
          <CheckCircle2 className="w-8 h-8 text-elegant-gold" />
        </button>
      )}
    </div>
  );
};

export default CreateReservationPage;
