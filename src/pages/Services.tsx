import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { SERVICES } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { X, Clock, Banknote, CalendarDays } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Services() {
  const { t } = useLanguage();
  const [selectedService, setSelectedService] = useState<typeof SERVICES[0] | null>(null);

  return (
    <div className="py-12 lg:py-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12 max-w-3xl">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">
            {t('Our Specialized Services', 'আমাদের বিশেষায়িত সেবাসমূহ')}
          </h1>
          <p className="text-lg text-slate-600">
            {t(
              'Explore our comprehensive range of physiotherapy treatments. Click on any service to learn more about the procedure, duration, and pricing.',
              'আমাদের ফিজিওথেরাপি চিকিৎসা সমূহের বিস্তারিত জানুন। যেকোনো সার্ভিসের উপর ক্লিক করে প্রক্রিয়া, সময় এবং খরচ সম্পর্কে জানুন।'
            )}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <motion.div
              whileHover={{ y: -4 }}
              key={service.id}
              onClick={() => setSelectedService(service)}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 cursor-pointer flex flex-col justify-between h-full"
            >
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-3 leading-tight">
                  {t(service.nameEn, service.nameBn)}
                </h3>
                <p className="text-slate-600 text-sm mb-6 line-clamp-3 leading-relaxed">
                  {t(service.descriptionEn, service.descriptionBn)}
                </p>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-slate-500 font-medium pt-4 border-t border-slate-50">
                <span className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1 rounded-md">
                  <Banknote className="w-4 h-4 text-green-600" />
                  ৳{service.price}
                </span>
                <span className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1 rounded-md">
                  <Clock className="w-4 h-4 text-blue-600" />
                  {service.duration} {t('min', 'মিনিট')}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden"
            >
              <div className="bg-slate-50 px-6 py-4 flex items-center justify-between border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-800 truncate pr-4">
                  {t(selectedService.nameEn, selectedService.nameBn)}
                </h3>
                <button
                  onClick={() => setSelectedService(null)}
                  className="w-8 h-8 flex items-center justify-center bg-white rounded-full text-slate-400 hover:text-slate-700 shadow-sm border border-slate-200 transition-colors shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-6">
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-2">
                    {t('Procedure / Details', 'প্রক্রিয়া / বিস্তারিত')}
                  </h4>
                  <p className="text-slate-600 leading-relaxed text-sm">
                    {t(selectedService.descriptionEn, selectedService.descriptionBn)}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-green-50 rounded-xl p-4 border border-green-100">
                    <div className="flex items-center gap-2 text-green-700 font-semibold mb-1">
                      <Banknote className="w-4 h-4" /> {t('Cost', 'খরচ')}
                    </div>
                    <div className="text-xl font-bold text-slate-900">৳{selectedService.price}</div>
                    <div className="text-xs text-slate-500 mt-1">{t('Per session', 'প্রতি সেশন')}</div>
                  </div>
                  <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                    <div className="flex items-center gap-2 text-blue-700 font-semibold mb-1">
                      <Clock className="w-4 h-4" /> {t('Duration', 'সময়কাল')}
                    </div>
                    <div className="text-xl font-bold text-slate-900">{selectedService.duration} <span className="text-base font-medium">{t('min', 'মিনিট')}</span></div>
                    <div className="text-xs text-slate-500 mt-1">{t('Approximate time', 'আনুমানিক সময়')}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100 mb-8">
                  <CalendarDays className="w-5 h-5 text-slate-400 shrink-0" />
                  <span>
                    <strong>{t('Recommendation: ', 'পরামর্শ: ')}</strong>
                    {t(selectedService.sessionsEn, selectedService.sessionsBn)}
                  </span>
                </div>

                <div className="flex gap-3">
                  <Link
                    to="/booking"
                    state={{ prefilledService: selectedService.id }}
                    className="flex-1 bg-green-700 hover:bg-green-800 text-white py-3 rounded-xl font-semibold text-center transition-colors shadow-sm"
                  >
                    {t('Book This Service', 'এই সেবাটি বুক করুন')}
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
