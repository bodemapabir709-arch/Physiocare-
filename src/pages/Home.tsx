import { useLanguage } from '../context/LanguageContext';
import { motion } from 'motion/react';
import { SERVICES } from '../data';
import { ArrowRight, Activity, ShieldCheck, Clock, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 lg:pt-24 lg:pb-32 overflow-hidden bg-white border-b border-slate-100">
        <div className="absolute inset-0 bg-slate-50/50 -z-10">
          <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] rounded-full bg-green-100/30 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] rounded-full bg-slate-200/50 blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.15 }
                }
              }}
              className="lg:col-span-7 flex flex-col justify-center"
            >
              <motion.div 
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } }}
                className="mb-6 inline-flex items-center gap-2 bg-green-700/10 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider w-fit"
              >
                <span className="w-2 h-2 rounded-full bg-green-700"></span>
                {t('Trusted Physiotherapy in Gazipur', 'গাজীপুরে নির্ভরযোগ্য ফিজিওথেরাপি')}
              </motion.div>
              
              <motion.h1 
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }}
                className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tight"
              >
                {t('Advanced Care for ', 'উন্নত সেবা, ')}
                <br className="hidden sm:block" />
                <span className="text-green-700">{t('Every Movement.', 'প্রতিটি নড়াচড়ায়।')}</span>
              </motion.h1>
              
              <motion.p 
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }}
                className="text-lg text-slate-600 mb-10 leading-relaxed max-w-lg"
              >
                {t(
                  'PhysioCare provides evidence-based physiotherapy and rehabilitation services specialized in Orthopedic, Neurological, and Sports injury recovery.',
                  'গাজীপুরের অন্যতম আধুনিক ও নির্ভরযোগ্য ফিজিওথেরাপি সেন্টার। আপনার দ্রুত সুস্থতা এবং স্বাভাবিক জীবনে ফেরাতে আমরা অঙ্গীকারবদ্ধ।'
                )}
              </motion.p>
              
              <motion.div 
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }}
                className="flex flex-wrap gap-4"
              >
                <Link
                  to="/booking"
                  className="bg-green-700 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-green-700/20 hover:bg-green-800 transition-all transform active:scale-95 flex items-center gap-2"
                >
                  {t('Book Appointment', 'বুকিং করুন')}
                </Link>
                <Link
                  to="/services"
                  className="bg-white border-2 border-slate-200 text-slate-900 px-8 py-4 rounded-xl font-bold hover:border-green-700 hover:text-green-700 transition-all"
                >
                  {t('Our Services', 'আমাদের সেবাসমূহ')}
                </Link>
              </motion.div>

              <motion.div 
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }}
                className="mt-16 flex gap-12"
              >
                <div>
                  <p className="text-3xl font-bold text-slate-900">5k+</p>
                  <p className="text-xs text-slate-400 uppercase tracking-widest font-bold mt-1">{t('Patient Recovered', 'সুস্থ রোগী')}</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-slate-900">10+</p>
                  <p className="text-xs text-slate-400 uppercase tracking-widest font-bold mt-1">{t('Years Exp.', 'বছরের অভিজ্ঞতা')}</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-slate-900">24/7</p>
                  <p className="text-xs text-slate-400 uppercase tracking-widest font-bold mt-1">{t('Emergency', 'জরুরী সেবা')}</p>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={{
                hidden: { opacity: 0, scale: 0.95, y: 30 },
                visible: { 
                  opacity: 1, 
                  scale: 1, 
                  y: 0,
                  transition: { duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] } 
                }
              }}
              className="lg:col-span-5 bg-slate-100 p-8 lg:p-12 rounded-3xl flex flex-col gap-8 shadow-inner border border-slate-200/50"
            >
              {/* Quick Booking Widget Simulation */}
              <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-50">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-900">
                  <Activity className="w-5 h-5 text-green-700" />
                  {t('Quick Appointment', 'দ্রুত অ্যাপয়েন্টমেন্ট')}
                </h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Full Name</label>
                      <input type="text" placeholder="John Doe" disabled className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm" />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Phone Number</label>
                      <div className="relative">
                        <span className="absolute left-3 top-3 text-xs font-bold text-slate-500">+880</span>
                        <input type="text" placeholder="1XXXXXXXXX" disabled className="w-full p-3 pl-12 bg-slate-50 border border-slate-200 rounded-lg text-sm" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Select Service</label>
                    <select disabled className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm appearance-none">
                      <option>Orthopedic Physiotherapy</option>
                    </select>
                  </div>
                  <Link to="/booking" className="w-full bg-red-600 text-white py-4 rounded-xl font-bold shadow-md hover:bg-red-700 transition-all flex justify-center items-center">
                    {t('Check Availability', 'সময় দেখুন')}
                  </Link>
                </div>
              </div>

              {/* Service Grid Peek */}
              <div className="grid grid-cols-2 gap-4">
                <Link to="/services" className="bg-white/60 p-4 rounded-xl border border-white hover:shadow-md transition-all cursor-pointer">
                  <p className="text-green-700 font-bold">৳৬০০</p>
                  <h4 className="text-sm font-bold text-slate-900 mt-1">Electrotherapy</h4>
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter mt-1">30 Mins Session</p>
                </Link>
                <Link to="/services" className="bg-white/60 p-4 rounded-xl border border-white hover:shadow-md transition-all cursor-pointer">
                  <p className="text-green-700 font-bold">৳৯০০</p>
                  <h4 className="text-sm font-bold text-slate-900 mt-1">Women Health</h4>
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter mt-1">45 Mins Session</p>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features/Trust Badges */}
      <section className="py-20 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
              {t('Why Choose PhysioCare?', 'কেন ফিজিওকেয়ার বেছে নিবেন?')}
            </h2>
            <p className="text-slate-600">
              {t(
                'We combine expert knowledge with advanced technology to provide the best possible care for your recovery journey.',
                'আপনার দ্রুত সুস্থতার জন্য আমরা বিশেষজ্ঞ জ্ঞান এবং আধুনিক প্রযুক্তির সমন্বয় ঘটিয়ে থাকি।'
              )}
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-green-100 transition-all duration-300 group">
              <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-green-700 transition-all">
                <ShieldCheck className="w-7 h-7 text-green-700 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{t('Certified Experts', 'সার্টিফাইড বিশেষজ্ঞ')}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {t('Highly qualified BPT, PGT professionals with extensive clinical experience.', 'উচ্চ শিক্ষিত পেশাদার থেরাপিস্ট, যাদের রয়েছে দীর্ঘদিনের ক্লিনিক্যাল অভিজ্ঞতা।')}
              </p>
            </div>
            
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:green-100 transition-all duration-300 group">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-blue-600 transition-all">
                <Activity className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{t('Modern Equipment', 'আধুনিক যন্ত্রপাতি')}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {t('State-of-the-art electrotherapy and rehabilitation technology.', 'সর্বাধুনিক প্রযুক্তির ব্যবহার যা আপনার দ্রুত সুস্থতা নিশ্চিত করে।')}
              </p>
            </div>
            
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:orange-100 transition-all duration-300 group">
              <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-orange-600 transition-all">
                <Clock className="w-7 h-7 text-orange-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{t('Flexible Timing', 'সুবিধাজনক সময়')}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {t('Open till 10 PM on weekdays to accommodate your busy schedule.', 'আপনার সুবিধার্থে কর্মব্যস্ত দিনের শেষেও রাত ১০টা পর্যন্ত আমাদের সেবা উন্মুক্ত।')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Services Preview */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">{t('Our Core Services', 'আমাদের প্রধান সেবাসমূহ')}</h2>
            <p className="text-slate-600">
              {t(
                'Comprehensive physiotherapy solutions designed to treat the root cause of your discomfort.',
                'আপনার ব্যথার মূল কারণ নির্ণয় করে আধুনিক ও বিজ্ঞানসম্মত ফিজিওথেরাপি চিকিৎসা প্রদান করা হয়।'
              )}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.slice(0, 3).map((service) => (
              <div key={service.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-100 group">
                <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-green-700 transition-colors">
                  {t(service.nameEn, service.nameBn)}
                </h3>
                <p className="text-slate-600 text-sm mb-6 line-clamp-2">
                  {t(service.descriptionEn, service.descriptionBn)}
                </p>
                <div className="flex justify-between items-center pt-4 border-t border-slate-50">
                  <div className="font-semibold text-slate-900">৳{service.price}</div>
                  <Link to="/services" className="text-green-700 font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all">
                    {t('View Details', 'বিস্তারিত দেখুন')} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-10">
            <Link to="/services" className="inline-flex items-center gap-2 text-green-700 font-semibold hover:text-green-800 transition-colors">
              {t('See All Services', 'সব সেবাসমূহ দেখুন')} <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
