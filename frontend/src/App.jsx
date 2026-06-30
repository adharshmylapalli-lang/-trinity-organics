import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { API_URL } from './utils/apiConfig';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Collaborate from './pages/Collaborate';
import Gallery from './pages/Gallery';
import Chatbot from './components/Chatbot';

export default function App() {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    const initMetaPixel = async () => {
      try {
        const res = await fetch(`${API_URL}/settings`);
        const data = await res.json();
        if (data.success && data.settings) {
          setSettings(data.settings);
          if (data.settings.metaPixelId) {
            const pixelId = data.settings.metaPixelId.trim();
            if (pixelId && !window.fbq) {
              !(function (f, b, e, v, n, t, s) {
                if (f.fbq) return;
                n = f.fbq = function () {
                  n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
                };
                if (!f._fbq) f._fbq = n;
                n.push = n;
                n.loaded = !0;
                n.version = '2.0';
                n.queue = [];
                t = b.createElement(e);
                t.async = !0;
                t.src = v;
                s = b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t, s);
              })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
              window.fbq('init', pixelId);
              window.fbq('track', 'PageView');
              console.log('Meta Pixel initialized with ID:', pixelId);
            }
          }
        }
      } catch (err) {
        console.error('Failed to load website settings:', err);
      }
    };
    initMetaPixel();
  }, []);

  return (
    <Router>
      <AuthProvider>
        {settings && settings.promoBannerEnabled && (
          (() => {
            let text = '';
            if (settings.promotions && settings.promotions.length > 0) {
              text = settings.promotions.join("   ★   ");
            } else if (settings.promoBannerText) {
              text = settings.promoBannerText;
            }
            if (!text) return null;
            text = text + "   ★   ";
            return (
              <div className="w-full bg-accent text-primary-dark overflow-hidden py-1.5 text-[11px] tracking-wider font-bold whitespace-nowrap relative select-none z-50 border-b border-primary/10 shadow-sm flex items-center">
                <div className="animate-marquee">
                  <span className="inline-block px-4">{text}</span>
                  <span className="inline-block px-4">{text}</span>
                  <span className="inline-block px-4">{text}</span>
                  <span className="inline-block px-4">{text}</span>
                </div>
              </div>
            );
          })()
        )}
        <div className="flex flex-col md:flex-row min-h-screen bg-cream dark:bg-[#0c130e] text-charcoal dark:text-cream transition-colors duration-300">
          {/* Navigation Header / Sidebar */}
          <Navbar />

          {/* Content Wrapper */}
          <div className="flex flex-col flex-grow min-h-screen w-full overflow-x-hidden">
            {/* Main Content Area */}
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/collaborate" element={<Collaborate />} />
                <Route path="*" element={<Navigate to="/gallery" replace />} />
              </Routes>
            </main>

            {/* Chatbot Floating Widget */}
            <Chatbot />

            {/* Footer */}
            <Footer />
          </div>
        </div>
      </AuthProvider>
    </Router>
  );
}
