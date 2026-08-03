import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingUtilities from './components/FloatingUtilities';
import OfflineBanner from './components/OfflineBanner';
import NightModal from './components/NightModal';

// Placeholder imports for pages
import Home from './pages/Home';
import Services from './pages/Services';
import Booking from './pages/Booking';
import About from './pages/About';
import Blog from './pages/Blog';
import Admin from './pages/Admin';

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 selection:bg-green-200 selection:text-green-900">
          <Navbar />
          <OfflineBanner />
          <NightModal />
          
          <main className="flex-grow pt-28"> {/* pt-28 to account for sticky header + marquee */}
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/booking" element={<Booking />} />
              <Route path="/about" element={<About />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/admin/*" element={<Admin />} />
            </Routes>
          </main>
          
          <Footer />
          <FloatingUtilities />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}
