import { useLanguage } from '../context/LanguageContext';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  const { t } = useLanguage();
  
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 mt-20 border-t-4 border-green-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-6 text-white">
              <div className="flex items-center justify-center w-8 h-8 bg-green-700 rounded-lg">
                <span className="font-bold">PC</span>
              </div>
              <span className="text-xl font-bold">PhysioCare Gazipur</span>
            </div>
            <p className="text-sm text-slate-400 max-w-xs">
              {t(
                'Providing high-quality, modern, and specialized physiotherapy services to help you recover faster.',
                'আধুনিক ও বিশেষজ্ঞ ফিজিওথেরাপি সেবার মাধ্যমে আপনার দ্রুত সুস্থতা নিশ্চিত করতে আমরা প্রতিশ্রুতিবদ্ধ।'
              )}
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">
              {t('Contact Details', 'যোগাযোগ')}
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                <span>
                  {t(
                    'Shaheed Tajuddin Ahmad Medical College Hospital Road, Rathkhola Dhal, Gazipur City.',
                    'শহীদ তাজউদ্দিন আহমেদ মেডিকেল কলেজ হাসপাতাল রোড, রথখোলা ঢাল, গাজীপুর মহানগর।'
                  )}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-green-500 shrink-0" />
                <span>+880 1687-340465</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-green-500 shrink-0" />
                <span>rumi@gmail.com</span>
              </li>
            </ul>
          </div>

          <div>
             <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">
              {t('Opening Hours', 'খোলার সময়')}
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex justify-between">
                <span>{t('Sat - Thu', 'শনি - বৃহস্পতি')}</span>
                <span className="text-white">9:00 AM - 10:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>{t('Friday', 'শুক্রবার')}</span>
                <span className="text-red-400 font-medium">{t('Closed', 'বন্ধ')}</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-slate-500">
          <p>© {new Date().getFullYear()} PhysioCare Gazipur. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed with DC ❤️ | PhysioCare Gazipur</p>
        </div>
      </div>
    </footer>
  );
}
