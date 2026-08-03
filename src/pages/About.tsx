import { useLanguage } from '../context/LanguageContext';
import { THERAPISTS } from '../data';
import { MapPin, Phone, Mail, Award, Users } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Clinic Background */}
        <section className="bg-white rounded-3xl p-8 lg:p-12 shadow-sm border border-slate-100 mb-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 font-medium text-sm mb-6 border border-blue-100">
                <Award className="w-4 h-4" />
                {t('Established 2015', 'প্রতিষ্ঠিত ২০১৫')}
              </div>
              <h1 className="text-3xl lg:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
                {t('Committed to Your ', 'আপনার সম্পূর্ণ ')}
                <span className="text-green-700">{t('Complete Recovery.', 'সুস্থতায় আমরা অঙ্গীকারবদ্ধ।')}</span>
              </h1>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  {t(
                    'PhysioCare Specialized Physiotherapy Centre was founded with a single mission: to provide the people of Gazipur with world-class, evidence-based physiotherapy treatments. We believe in treating the root cause of the pain, not just the symptoms.',
                    'গাজীপুরবাসীর জন্য একটি আধুনিক ও বিশ্বমানের ফিজিওথেরাপি সেন্টার গড়ে তোলার লক্ষ্যেই ফিজিওকেয়ারের প্রতিষ্ঠা। আমরা শুধুমাত্র ব্যথার উপশম নয়, বরং ব্যথার মূল কারণ নির্ণয় করে তার সঠিক চিকিৎসায় বিশ্বাসী।'
                  )}
                </p>
                <p>
                  {t(
                    'Equipped with state-of-the-art machinery and staffed by highly qualified graduates (BPT, PGT), our clinic stands as a beacon of hope for patients suffering from chronic pain, sports injuries, and neurological conditions.',
                    'সর্বাধুনিক যন্ত্রপাতি এবং উচ্চ শিক্ষিত (BPT, PGT) বিশেষজ্ঞ থেরাপিস্টদের সমন্বয়ে আমাদের এই সেন্টার। দীর্ঘমেয়াদি ব্যথা, স্পোর্টস ইনজুরি বা স্ট্রোকজনিত প্যারালাইসিসের রোগীদের জন্য এটি একটি নির্ভরযোগ্য প্রতিষ্ঠান।'
                  )}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div className="text-3xl font-black text-green-700 mb-1">5,000+</div>
                  <div className="text-sm font-medium text-slate-600">{t('Recovered Patients', 'সুস্থ হওয়া রোগী')}</div>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div className="text-3xl font-black text-blue-700 mb-1">100%</div>
                  <div className="text-sm font-medium text-slate-600">{t('Commitment to Care', 'সেবার প্রতি প্রতিশ্রুতি')}</div>
                </div>
              </div>
            </div>
            
            <div className="relative h-[400px] lg:h-full rounded-2xl overflow-hidden shadow-lg border border-slate-200">
              {/* Google Maps Embed */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m2!1s0x375a31a980757a3d%3A0xc3f7a268e3dbf2a0!2sShaheed%20Tajuddin%20Ahmad%20Medical%20College%20Hospital!5e0!3m2!1sen!2sbd!4v1715000000000!5m2!1sen!2sbd" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              ></iframe>
              <div className="absolute top-4 left-4 right-4 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-md border border-white/50">
                 <h3 className="font-bold text-slate-900 flex items-center gap-2 mb-1">
                   <MapPin className="w-5 h-5 text-red-500" /> PhysioCare Gazipur
                 </h3>
                 <p className="text-xs text-slate-600 font-medium">Shaheed Tajuddin Ahmad Medical College Hospital Road</p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <div className="mb-8 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-4 flex items-center justify-center gap-3">
            <Users className="w-8 h-8 text-green-700" />
            {t('Meet Our Experts', 'আমাদের বিশেষজ্ঞদের জানুন')}
          </h2>
          <p className="text-slate-600">
            {t('Our team consists of highly trained and compassionate professionals dedicated to your health.', 'আমাদের রয়েছে একদল উচ্চ শিক্ষিত, দক্ষ এবং সহানুভূতিশীল থেরাপিস্ট যারা আপনার সুস্থতার জন্য নিবেদিত।')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {THERAPISTS.map((therapist, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              key={therapist.id} 
              className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl transition-shadow group"
            >
              <div className="h-48 bg-slate-200 relative overflow-hidden flex items-end justify-center pt-8">
                 <div className="w-32 h-40 bg-slate-400 rounded-t-full shadow-inner border-4 border-white/50 relative overflow-hidden">
                   {/* Placeholder for Therapist Image, using a generic avatar shape */}
                   <div className="absolute inset-0 bg-gradient-to-tr from-slate-500 to-slate-400"></div>
                   <div className="absolute top-4 left-1/2 -translate-x-1/2 w-16 h-16 bg-slate-200 rounded-full"></div>
                   <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-16 bg-slate-200 rounded-t-[40px]"></div>
                 </div>
                 <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2 py-1 rounded text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                   {t('Verified', 'যাচাইকৃত')}
                 </div>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-green-700 transition-colors">
                  {t(therapist.nameEn, therapist.nameBn)}
                </h3>
                <p className="text-green-700 font-semibold text-sm mb-3">
                  {t(therapist.degreeEn, therapist.degreeBn)}
                </p>
                <div className="bg-slate-50 py-2 px-3 rounded-lg text-sm text-slate-600 font-medium inline-block border border-slate-100">
                  {t(therapist.specializationEn, therapist.specializationBn)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </div>
  );
}
