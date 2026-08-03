import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { SERVICES, THERAPISTS } from '../data';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import { useLocation } from 'react-router-dom';
import { CheckCircle2, AlertCircle, Calendar as CalendarIcon, MapPin, Calculator, Printer, ShieldCheck, Banknote } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Booking() {
  const { t } = useLanguage();
  const location = useLocation();
  const prefilledService = location.state?.prefilledService || '';

  // Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+880');
  const [email, setEmail] = useState('');
  const [serviceId, setServiceId] = useState(prefilledService);
  const [doctorId, setDoctorId] = useState('');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');
  const [isHomeVisit, setIsHomeVisit] = useState(false);
  const [distanceKm, setDistanceKm] = useState<number | ''>('');
  const [isFemalePreferred, setIsFemalePreferred] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'Cash' | 'bKash'>('Cash');
  const [trxId, setTrxId] = useState('');
  const [coupon, setCoupon] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [discountAmount, setDiscountAmount] = useState(0);

  // UI State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [generatedToken, setGeneratedToken] = useState<{ id: string; token: string; fullData: any } | null>(null);

  // Validation
  const phoneRegex = /^(\+880|880)?1[3-9]\d{8}$/;
  const isPhoneValid = phoneRegex.test(phone);
  const isPhoneError = phone.length > 4 && !isPhoneValid; // Don't show error immediately on typing prefix
  
  // Date validation (block Fridays)
  const isFriday = (dateString: string) => {
    if (!dateString) return false;
    const d = new Date(dateString);
    return d.getDay() === 5; // 0=Sun, 1=Mon... 5=Fri
  };

  // Calculations
  const selectedService = SERVICES.find(s => s.id === serviceId);
  const basePrice = selectedService?.price || 0;
  const travelCost = isHomeVisit && typeof distanceKm === 'number' ? distanceKm * 50 : 0;
  const subTotal = basePrice + travelCost;
  const finalFee = subTotal - discountAmount;

  // Coupon Logic
  const handleApplyCoupon = () => {
    if (coupon.trim().toUpperCase() === 'PHYSIO10') {
      const discount = Math.round(subTotal * 0.1);
      setDiscountAmount(discount);
      setAppliedCoupon('PHYSIO10');
      setErrorMsg('');
    } else {
      setDiscountAmount(0);
      setAppliedCoupon(null);
      setErrorMsg(t('Invalid coupon code.', 'ভুল কুপন কোড।'));
    }
  };

  // Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!isPhoneValid) {
      setErrorMsg(t('Please enter a valid phone number.', 'অনুগ্রহ করে সঠিক ফোন নম্বর দিন।'));
      return;
    }
    if (isFriday(date)) {
      setErrorMsg(t('Our center is closed on Fridays. Please select another date.', 'শুক্রবার আমাদের সেন্টার বন্ধ থাকে। অন্য দিন নির্বাচন করুন।'));
      return;
    }
    if (paymentMethod === 'bKash' && trxId.trim().length < 8) {
      setErrorMsg(t('Please enter a valid bKash Transaction ID.', 'অনুগ্রহ করে সঠিক বিকাশ ট্রানজেকশন আইডি দিন।'));
      return;
    }
    if (isHomeVisit && (!distanceKm || distanceKm <= 0)) {
       setErrorMsg(t('Please enter a valid distance for home visit.', 'হোম ভিজিটের জন্য সঠিক দূরত্ব দিন।'));
       return;
    }

    setIsSubmitting(true);
    try {
      // Generate unique token
      const randomPart = Math.floor(100000 + Math.random() * 900000);
      const token = `PC-${randomPart}`;
      
      const newBooking = {
        name,
        phone,
        email,
        service: selectedService?.nameEn || '',
        doctor: THERAPISTS.find(d => d.id === doctorId)?.nameEn || 'Any Available',
        date,
        homeVisit: isHomeVisit,
        distanceKm: distanceKm || 0,
        travelCost,
        notes,
        paymentMethod,
        trxId: paymentMethod === 'bKash' ? trxId : '',
        couponApplied: appliedCoupon || '',
        discountAmount,
        finalFee,
        status: 'Pending',
        createdAt: new Date().toISOString(),
        token,
        isFemalePreferred
      };

      const docRef = await addDoc(collection(db, 'bookings'), newBooking);
      setGeneratedToken({ id: docRef.id, token, fullData: newBooking });
      
    } catch (err: any) {
      console.error('Booking failed:', err);
      setErrorMsg(t('Booking failed. Please try again.', 'বুকিং ব্যর্থ হয়েছে। পুনরায় চেষ্টা করুন।'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (generatedToken) {
    return (
      <div className="py-12 bg-slate-50 min-h-screen flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-xl max-w-2xl w-full p-8 print:p-0 print:shadow-none print:w-full border border-slate-100 relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-3 bg-green-700 print:hidden"></div>
           
           <div className="text-center mb-10 mt-4">
             <div className="w-16 h-16 bg-green-50 text-green-700 rounded-full flex items-center justify-center mx-auto mb-4 print:hidden shadow-inner">
               <CheckCircle2 className="w-8 h-8" />
             </div>
             <h2 className="text-3xl font-bold text-slate-800 mb-2">
               {t('Booking Confirmed!', 'বুকিং নিশ্চিত হয়েছে!')}
             </h2>
             <p className="text-slate-500">
               {t('Please save your token number for counter reference.', 'কাউন্টারে দেখানোর জন্য আপনার টোকেন নম্বরটি সংরক্ষণ করুন।')}
             </p>
           </div>

           <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 mb-8 print:bg-white print:border-black print:rounded-none">
             <div className="text-center mb-8 pb-8 border-b border-slate-200 print:border-dashed">
               <div className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-2">Token Number</div>
               <div className="text-5xl font-extrabold text-green-700 tracking-wider font-mono">{generatedToken.token}</div>
             </div>

             <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
               <div>
                 <span className="text-slate-500 block mb-1">{t('Patient Name', 'রোগীর নাম')}</span>
                 <span className="font-bold text-slate-800">{generatedToken.fullData.name}</span>
               </div>
               <div>
                 <span className="text-slate-500 block mb-1">{t('Date', 'তারিখ')}</span>
                 <span className="font-bold text-slate-800">{generatedToken.fullData.date}</span>
               </div>
               <div>
                 <span className="text-slate-500 block mb-1">{t('Service', 'সেবা')}</span>
                 <span className="font-bold text-slate-800">{generatedToken.fullData.service}</span>
               </div>
               <div>
                 <span className="text-slate-500 block mb-1">{t('Total Fee', 'মোট ফি')}</span>
                 <span className="font-bold text-green-700 text-lg">৳{generatedToken.fullData.finalFee}</span>
               </div>
             </div>
           </div>

           <div className="flex gap-4 print:hidden">
             <button onClick={handlePrint} className="flex-1 bg-slate-800 hover:bg-slate-900 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-colors">
               <Printer className="w-5 h-5" /> {t('Print Receipt', 'রসিদ প্রিন্ট করুন')}
             </button>
             <button onClick={() => window.location.href = '/'} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-xl font-medium transition-colors">
               {t('Back to Home', 'হোমে ফিরে যান')}
             </button>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-10 text-center max-w-2xl mx-auto">
          <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mb-4">
            {t('Book an Appointment', 'অ্যাপয়েন্টমেন্ট বুক করুন')}
          </h1>
          <p className="text-slate-600">
            {t('Fill out the form below to schedule your visit. We will confirm your appointment shortly.', 'আপনার ভিজিটের জন্য নিচের ফর্মটি পূরণ করুন।')}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto">
          {/* Main Form Area */}
          <div className="flex-grow lg:w-2/3">
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100">
              
              {errorMsg && (
                <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r-xl flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <p className="font-medium text-sm">{errorMsg}</p>
                </div>
              )}

              <div className="space-y-6">
                {/* Personal Details */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      {t('Patient Name', 'রোগীর নাম')} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={e => setName(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                      placeholder={t('Enter full name', 'পূর্ণ নাম লিখুন')}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      {t('Phone Number', 'ফোন নম্বর')} <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={e => {
                          const val = e.target.value;
                          if (!val.startsWith('+880') && val.length < 4) {
                            setPhone('+880');
                          } else {
                            setPhone(val);
                          }
                        }}
                        className={`w-full px-4 py-3 bg-slate-50 border rounded-xl focus:ring-2 focus:border-transparent outline-none transition-all pr-10 ${
                          isPhoneError ? 'border-red-400 focus:ring-red-500' : 
                          isPhoneValid ? 'border-green-400 focus:ring-green-500' : 'border-slate-200 focus:ring-green-500'
                        }`}
                      />
                      {isPhoneValid && (
                        <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-green-500" />
                      )}
                      {isPhoneError && (
                        <AlertCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-red-500" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Service & Doctor */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      {t('Select Service', 'সেবা নির্বাচন করুন')} <span className="text-red-500">*</span>
                    </label>
                    <select
                      required
                      value={serviceId}
                      onChange={e => setServiceId(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none appearance-none"
                    >
                      <option value="" disabled>{t('Choose a service...', 'একটি সেবা নির্বাচন করুন...')}</option>
                      {SERVICES.map(s => (
                        <option key={s.id} value={s.id}>{t(s.nameEn, s.nameBn)} - ৳{s.price}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      {t('Preferred Doctor (Optional)', 'পছন্দের ডাক্তার (ঐচ্ছিক)')}
                    </label>
                    <select
                      value={doctorId}
                      onChange={e => {
                        setDoctorId(e.target.value);
                        if (e.target.value === 't3') setIsFemalePreferred(true); // Dr. Farhana is female expert
                      }}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none appearance-none"
                    >
                      <option value="">{t('Any Available Specialist', 'যেকোনো উপলব্ধ বিশেষজ্ঞ')}</option>
                      {THERAPISTS.map(tData => (
                        <option key={tData.id} value={tData.id}>{t(tData.nameEn, tData.nameBn)}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Date & Privacy */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2 flex justify-between">
                      <span>{t('Appointment Date', 'অ্যাপয়েন্টমেন্ট তারিখ')} <span className="text-red-500">*</span></span>
                      {isFriday(date) && <span className="text-red-500 text-xs mt-0.5">{t('Closed on Fridays', 'শুক্রবারে বন্ধ')}</span>}
                    </label>
                    <div className="relative">
                      <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        type="date"
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={date}
                        onChange={e => setDate(e.target.value)}
                        className={`w-full pl-12 pr-4 py-3 bg-slate-50 border rounded-xl outline-none transition-all ${
                          isFriday(date) ? 'border-red-400 focus:ring-2 focus:ring-red-500' : 'border-slate-200 focus:ring-2 focus:ring-green-500 focus:border-transparent'
                        }`}
                      />
                    </div>
                  </div>
                  <div className="flex flex-col justify-center pt-6">
                    <label className="flex items-center gap-3 cursor-pointer group p-3 bg-pink-50 rounded-xl border border-pink-100 hover:bg-pink-100 transition-colors">
                      <div className="relative flex items-center justify-center">
                        <input
                          type="checkbox"
                          checked={isFemalePreferred}
                          onChange={e => setIsFemalePreferred(e.target.checked)}
                          className="w-5 h-5 rounded border-pink-300 text-pink-600 focus:ring-pink-500 bg-white"
                        />
                      </div>
                      <div className="flex flex-col">
                         <span className="text-sm font-bold text-pink-900 flex items-center gap-1">
                           <ShieldCheck className="w-4 h-4" /> {t('Women-Dedicated Care', 'নারীদের জন্য বিশেষ সুরক্ষা')}
                         </span>
                         <span className="text-xs text-pink-700">
                           {t('Request female therapist', 'মহিলা থেরাপিস্টের জন্য অনুরোধ করুন')}
                         </span>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Home Visit Toggle */}
                <div className="border-y border-slate-100 py-6 my-2">
                   <label className="flex items-center justify-between cursor-pointer">
                      <div>
                        <span className="block font-bold text-slate-800">{t('Home Visit Service', 'হোম ভিজিট সার্ভিস')}</span>
                        <span className="text-sm text-slate-500">{t('Get therapy at your home (extra travel cost applies)', 'আপনার বাড়িতে থেরাপি নিন (অতিরিক্ত যাতায়াত খরচ প্রযোজ্য)')}</span>
                      </div>
                      <div className="relative">
                        <input type="checkbox" className="sr-only" checked={isHomeVisit} onChange={e => setIsHomeVisit(e.target.checked)} />
                        <div className={`block w-14 h-8 rounded-full transition-colors ${isHomeVisit ? 'bg-green-500' : 'bg-slate-200'}`}></div>
                        <div className={`absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${isHomeVisit ? 'translate-x-6' : ''}`}></div>
                      </div>
                   </label>

                   <AnimatePresence>
                     {isHomeVisit && (
                       <motion.div
                         initial={{ height: 0, opacity: 0 }}
                         animate={{ height: 'auto', opacity: 1 }}
                         exit={{ height: 0, opacity: 0 }}
                         className="overflow-hidden mt-4"
                       >
                         <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-end gap-4">
                           <div className="flex-grow">
                             <label className="block text-sm font-semibold text-slate-700 mb-2">
                               {t('Distance from clinic (km)', 'ক্লিনিক থেকে দূরত্ব (কি.মি.)')} <span className="text-red-500">*</span>
                             </label>
                             <div className="relative">
                               <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                               <input
                                 type="number"
                                 min="1"
                                 step="0.1"
                                 value={distanceKm}
                                 onChange={e => setDistanceKm(e.target.value ? parseFloat(e.target.value) : '')}
                                 className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-green-500"
                                 placeholder="e.g. 5"
                               />
                             </div>
                           </div>
                           <div className="bg-white px-4 py-2.5 rounded-lg border border-slate-200 font-bold text-slate-700 whitespace-nowrap">
                             Cost: ৳{travelCost}
                           </div>
                         </div>
                       </motion.div>
                     )}
                   </AnimatePresence>
                </div>
                
                {/* Payment Method */}
                <div>
                   <label className="block text-sm font-semibold text-slate-700 mb-3">
                     {t('Payment Method', 'পেমেন্ট পদ্ধতি')}
                   </label>
                   <div className="grid grid-cols-2 gap-4">
                     <label className={`cursor-pointer border-2 rounded-xl p-4 flex flex-col items-center justify-center gap-2 transition-all ${paymentMethod === 'Cash' ? 'border-green-600 bg-green-50' : 'border-slate-200 hover:border-green-300'}`}>
                       <input type="radio" name="payment" value="Cash" checked={paymentMethod === 'Cash'} onChange={() => setPaymentMethod('Cash')} className="sr-only" />
                       <Banknote className={`w-6 h-6 ${paymentMethod === 'Cash' ? 'text-green-600' : 'text-slate-400'}`} />
                       <span className={`font-semibold ${paymentMethod === 'Cash' ? 'text-green-800' : 'text-slate-600'}`}>{t('Pay at Counter', 'কাউন্টারে দিন')}</span>
                     </label>
                     <label className={`cursor-pointer border-2 rounded-xl p-4 flex flex-col items-center justify-center gap-2 transition-all ${paymentMethod === 'bKash' ? 'border-pink-500 bg-pink-50' : 'border-slate-200 hover:border-pink-300'}`}>
                       <input type="radio" name="payment" value="bKash" checked={paymentMethod === 'bKash'} onChange={() => setPaymentMethod('bKash')} className="sr-only" />
                       <svg className={`w-6 h-6 ${paymentMethod === 'bKash' ? 'text-pink-600' : 'text-slate-400'}`} viewBox="0 0 24 24" fill="currentColor">
                         <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9v-2h2v2zm0-4H9V7h2v5zm4 4h-2v-2h2v2zm0-4h-2V7h2v5z"/>
                       </svg>
                       <span className={`font-semibold ${paymentMethod === 'bKash' ? 'text-pink-800' : 'text-slate-600'}`}>{t('bKash (Online)', 'বিকাশ')}</span>
                     </label>
                   </div>

                   <AnimatePresence>
                     {paymentMethod === 'bKash' && (
                       <motion.div
                         initial={{ height: 0, opacity: 0 }}
                         animate={{ height: 'auto', opacity: 1 }}
                         exit={{ height: 0, opacity: 0 }}
                         className="overflow-hidden mt-4"
                       >
                         <div className="bg-pink-50 p-4 rounded-xl border border-pink-200">
                           <p className="text-sm text-pink-800 mb-3 font-medium">
                             {t('Please send money to ', 'অনুগ্রহ করে টাকা পাঠান ')} <strong>01687-340465 (Personal)</strong> {t(' and enter TrxID below.', 'এবং নিচের ঘরে TrxID দিন।')}
                           </p>
                           <input
                             type="text"
                             value={trxId}
                             onChange={e => setTrxId(e.target.value)}
                             placeholder="e.g. 8JL2A8F..."
                             className="w-full px-4 py-2.5 bg-white border border-pink-200 rounded-lg outline-none focus:ring-2 focus:ring-pink-500 font-mono uppercase"
                           />
                         </div>
                       </motion.div>
                     )}
                   </AnimatePresence>
                </div>
              </div>
            </form>
          </div>

          {/* Summary & Coupon Sidebar */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 sticky top-28 overflow-hidden">
              <div className="bg-slate-900 p-6 text-white">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-green-400" />
                  {t('Booking Summary', 'বুকিং সারাংশ')}
                </h3>
              </div>
              
              <div className="p-6">
                <div className="space-y-4 text-sm font-medium text-slate-600 border-b border-slate-100 pb-6 mb-6">
                  <div className="flex justify-between">
                    <span>{t('Selected Service:', 'নির্বাচিত সেবা:')}</span>
                    <span className="text-slate-900 text-right w-1/2 truncate">{selectedService?.nameEn || '-'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{t('Service Fee:', 'সেবা ফি:')}</span>
                    <span className="text-slate-900 font-bold">৳{basePrice}</span>
                  </div>
                  {isHomeVisit && (
                    <div className="flex justify-between text-blue-700 bg-blue-50 p-2 rounded-lg -mx-2">
                      <span>{t('Travel Cost (Home Visit):', 'যাতায়াত খরচ:')}</span>
                      <span className="font-bold">+ ৳{travelCost}</span>
                    </div>
                  )}
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-green-700 bg-green-50 p-2 rounded-lg -mx-2">
                      <span>{t('Discount Applied:', 'ডিসকাউন্ট:')}</span>
                      <span className="font-bold">- ৳{discountAmount}</span>
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-end mb-8">
                  <span className="text-lg font-bold text-slate-800">{t('Total Amount', 'সর্বমোট')}</span>
                  <span className="text-3xl font-extrabold text-green-700">৳{finalFee}</span>
                </div>

                <div className="mb-8">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    {t('Have a Coupon?', 'কুপন আছে?')}
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={coupon}
                      onChange={e => setCoupon(e.target.value)}
                      disabled={appliedCoupon !== null}
                      placeholder="e.g. PHYSIO10"
                      className="flex-grow px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-green-500 uppercase font-mono text-sm"
                    />
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      disabled={appliedCoupon !== null || !coupon.trim()}
                      className="px-4 py-2 bg-slate-800 hover:bg-slate-900 disabled:opacity-50 text-white text-sm font-semibold rounded-lg transition-colors"
                    >
                      {appliedCoupon ? t('Applied', 'যুক্ত') : t('Apply', 'প্রয়োগ')}
                    </button>
                  </div>
                  {appliedCoupon && (
                    <p className="text-xs text-green-600 font-medium mt-2">
                      {t(`Discount Applied: ৳${discountAmount} off`, `ডিসকাউন্ট যুক্ত হয়েছে: ৳${discountAmount} ছাড়`)}
                    </p>
                  )}
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting || !serviceId || isFriday(date) || !isPhoneValid || !date || !name}
                  className="w-full bg-green-700 hover:bg-green-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-green-700/20 hover:shadow-green-700/40 transition-all duration-300 flex items-center justify-center gap-2 transform active:scale-[0.98]"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  ) : (
                    t('Confirm Booking', 'বুকিং নিশ্চিত করুন')
                  )}
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
