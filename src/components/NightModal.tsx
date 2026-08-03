import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion, AnimatePresence } from 'motion/react';
import { MoonStar, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NightModal() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const checkTime = () => {
      const now = new Date();
      const hours = now.getHours();
      // Past 10 PM (22:00) or before 9 AM (09:00)
      if (hours >= 22 || hours < 9) {
        // Only show once per session
        if (!sessionStorage.getItem('nightModalShown')) {
          setIsOpen(true);
          sessionStorage.setItem('nightModalShown', 'true');
        }
      }
    };
    
    checkTime();
  }, []);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden relative"
        >
          <div className="absolute top-4 right-4">
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-600 transition-colors bg-slate-100 rounded-full p-1">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <MoonStar className="w-8 h-8" />
            </div>
            
            <h2 className="text-2xl font-bold text-slate-800 mb-3">
              {t('We are currently closed', 'আমাদের সেন্টার এখন বন্ধ')}
            </h2>
            
            <p className="text-slate-600 mb-8 leading-relaxed">
              {t(
                'It is past 10:00 PM. Our clinic is currently closed. You can still book an appointment for tomorrow.',
                'রাত ১০টা বেজে গেছে। আমাদের ক্লিনিকটি এখন বন্ধ রয়েছে। তবে আপনি আগামীকালের জন্য বুকিং করতে পারেন।'
              )}
            </p>
            
            <div className="flex flex-col gap-3">
              <Link
                to="/booking"
                onClick={() => setIsOpen(false)}
                className="w-full py-3 px-4 bg-green-700 hover:bg-green-800 text-white rounded-xl font-medium transition-colors"
              >
                {t('Book for Tomorrow', 'আগামীকালের জন্য বুকিং করুন')}
              </Link>
              <button
                onClick={() => setIsOpen(false)}
                className="w-full py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-medium transition-colors"
              >
                {t('Close', 'বন্ধ করুন')}
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
