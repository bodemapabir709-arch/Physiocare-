import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { db } from '../firebase';
import { Link, useLocation } from 'react-router-dom';
import { HeartPulse, Menu, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const { language, toggleLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [marqueeText, setMarqueeText] = useState({
    en: 'Notice: Our center is closed every Friday and on public holidays.',
    bn: 'বিশেষ বিজ্ঞপ্তি: প্রতি শুক্রবার ও সরকারি ছুটির দিন আমাদের সেন্টার বন্ধ থাকে...'
  });
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const q = query(collection(db, 'notices'), where('isActive', '==', true));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const data = snapshot.docs[0].data();
        setMarqueeText({ en: data.textEn, bn: data.textBn });
      }
    });
    return () => unsubscribe();
  }, []);

  const navLinks = [
    { path: '/', en: 'Home', bn: 'হোম' },
    { path: '/services', en: 'Services', bn: 'সেবা সমূহ' },
    { path: '/booking', en: 'Book Now', bn: 'বুকিং করুন' },
    { path: '/about', en: 'About Us', bn: 'আমাদের সম্পর্কে' },
    { path: '/blog', en: 'Blog', bn: 'ব্লগ' },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-xl shadow-sm border-b border-slate-100' : 'bg-white/80 backdrop-blur-md border-b border-slate-100'}`}>
      {/* Marquee */}
      <div className="bg-red-600 flex items-center text-white text-xs font-medium py-1.5 overflow-hidden">
        <div className="whitespace-nowrap animate-marquee inline-block px-4">
          {t(marqueeText.en, marqueeText.bn)}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-green-700 rounded-full flex items-center justify-center animate-lub-dub">
              <HeartPulse className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-green-700 leading-none tracking-tight">PhysioCare</span>
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold mt-1">Specialized Centre • Gazipur</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-green-700 relative ${
                  location.pathname === link.path ? 'text-green-800' : 'text-slate-600'
                }`}
              >
                {t(link.en, link.bn)}
                {location.pathname === link.path && (
                  <motion.div layoutId="underline" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-green-700 rounded-full" />
                )}
              </Link>
            ))}
            
            {/* Language Toggle */}
            <div className="flex items-center bg-slate-100 rounded-full p-1 border border-slate-200">
              <button
                onClick={() => language !== 'en' && toggleLanguage()}
                className={`px-4 py-1 text-xs font-bold rounded-full transition-all ${language === 'en' ? 'bg-white shadow-sm text-green-700' : 'text-slate-400 hover:text-green-700'}`}
              >
                EN
              </button>
              <button
                onClick={() => language !== 'bn' && toggleLanguage()}
                className={`px-4 py-1 text-xs font-bold rounded-full transition-all ${language === 'bn' ? 'bg-white shadow-sm text-green-700' : 'text-slate-400 hover:text-green-700'}`}
              >
                বাংলা
              </button>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
             <button
                onClick={toggleLanguage}
                className="flex items-center justify-center w-8 h-8 bg-slate-100 rounded-full text-slate-700 text-xs font-bold"
              >
                {language === 'en' ? 'EN' : 'বাং'}
              </button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-600 p-2">
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 shadow-lg overflow-hidden"
          >
            <div className="flex flex-col px-4 py-4 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-base font-medium ${location.pathname === link.path ? 'text-green-700' : 'text-slate-600'}`}
                >
                  {t(link.en, link.bn)}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
