import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Phone, Mail, MapPin } from 'lucide-react';
import { getMapsUrls } from '../utils/maps';
import { API_URL } from '../utils/apiConfig';

const getSocialIcon = (platform, className = "h-8 w-8") => {
  const name = (platform || '').toLowerCase().trim();
  if (name.includes('instagram')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
      </svg>
    );
  }
  if (name.includes('facebook')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
      </svg>
    );
  }
  const isTwitterX = name.includes('twitter') || name === 'x' || name.split(/[\s/_.-]+/).includes('x');
  if (isTwitterX) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
        <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
      </svg>
    );
  }
  if (name.includes('youtube')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
      </svg>
    );
  }
  if (name.includes('whatsapp')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
      </svg>
    );
  }
  if (name.includes('linkedin')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
        <rect x="2" y="9" width="4" height="12"></rect>
        <circle cx="4" cy="4" r="2"></circle>
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="2" y1="12" x2="22" y2="12"></line>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
    </svg>
  );
};

// getMapsUrls helper imported from utils/maps

export default function Footer() {
  const [settings, setSettings] = useState({
    footerDescription: 'Crafting 100% pure, wood-pressed oils using traditional stone and wooden ghani techniques. Health, purity, and heritage in every drop.',
    footerAddress: '123 Ghani Street, Gandhipuram, Coimbatore, Tamil Nadu, 641001',
    footerPhone: '+91 98765 43210',
    footerEmail: 'support@trinityorganics.in',
    instagramLink: '',
    facebookLink: '',
    socialLinks: []
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch(`${API_URL}/settings`);
        const data = await res.json();
        if (data.success && data.settings) {
          setSettings(data.settings);
        }
      } catch (err) {
        console.error('Failed to fetch footer settings:', err);
      }
    };
    fetchSettings();
  }, []);

  const socialLinksToUse = [];

  // 1. Resolve Instagram Link
  let instagramUrl = 'https://www.instagram.com/trinityorganics7?igsh=N3E4enJ4eGhoYzFm';
  if (settings.instagramLink) {
    instagramUrl = settings.instagramLink;
  } else {
    const dbInsta = (settings.socialLinks || []).find(l => l && (l.platform || '').toLowerCase().trim() === 'instagram');
    if (dbInsta) instagramUrl = dbInsta.url;
  }
  socialLinksToUse.push({ platform: 'Instagram', url: instagramUrl });

  // 2. Resolve Custom Links (filtering out Instagram and Facebook case-insensitively)
  const customLinks = (settings.socialLinks || []).filter(
    (link) => {
      if (!link) return false;
      const name = (link.platform || '').toLowerCase().trim();
      return name !== 'instagram' && name !== 'facebook';
    }
  );
  socialLinksToUse.push(...customLinks);

  // 3. Resolve Facebook Link
  let facebookUrl = 'https://www.facebook.com/trinityorganics7';
  if (settings.facebookLink) {
    facebookUrl = settings.facebookLink;
  } else {
    const dbFb = (settings.socialLinks || []).find(l => l && (l.platform || '').toLowerCase().trim() === 'facebook');
    if (dbFb) facebookUrl = dbFb.url;
  }
  socialLinksToUse.push({ platform: 'Facebook', url: facebookUrl });

  return (
    <footer className="bg-primary-dark text-cream border-t border-primary/20 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Column 1: Brand Description */}
          <div className="space-y-4 text-left">
            <div className="flex items-center space-x-3 flex-wrap gap-y-2">
              <Link to="/" className="flex items-center space-x-2 group">
                <Leaf className="h-6 w-6 text-accent group-hover:rotate-12 transition-transform duration-300 flex-shrink-0" />
                <span className="font-heading text-lg font-bold tracking-widest text-white">TRINITY ORGANICS</span>
              </Link>
              {settings.googleMapsEmbedUrl && (
                <a
                  href={getMapsUrls(settings.googleMapsEmbedUrl).linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1 px-2.5 py-1 bg-accent/15 border border-accent/30 text-accent rounded-full text-[10px] font-bold uppercase tracking-wider hover:bg-accent/25 transition-all duration-300"
                  title="View our location on Google Maps"
                >
                  <MapPin className="h-3 w-3" />
                  <span>Our Location</span>
                </a>
              )}
            </div>
            <p className="text-xs text-cream/70 leading-relaxed font-light">
              {settings.footerDescription || 'Crafting 100% pure, wood-pressed oils using traditional stone and wooden ghani techniques. Health, purity, and heritage in every drop.'}
            </p>
            {/* Social Media Links */}
            <div className="flex items-center space-x-3 pt-2">
              {socialLinksToUse.map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white/5 text-cream/90 hover:text-accent hover:bg-white/10 rounded-full transition-all duration-300 hover:scale-105"
                  aria-label={link.platform}
                  title={link.platform}
                >
                  {getSocialIcon(link.platform, "h-5 w-5")}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="text-left">
            <h3 className="text-white font-heading text-sm font-bold tracking-wider mb-4 pb-1 border-b border-accent/20 inline-block">
              Quick Links
            </h3>
            <ul className="space-y-2 text-xs font-light text-cream/85">
              {((settings.footerLinks && settings.footerLinks.length > 0)
                ? settings.footerLinks
                : [
                    { label: 'Home', path: '/' },
                    { label: 'About Us', path: '/about' },
                    { label: 'Contact Support', path: '/contact' }
                  ]
              ).map((link, idx) => (
                <li key={idx}>
                  <Link to={link.path} className="hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div className="text-left">
            <h3 className="text-white font-heading text-sm font-bold tracking-wider mb-4 pb-1 border-b border-accent/20 inline-block">
              Contact Info
            </h3>
            <ul className="space-y-3 text-xs font-light text-cream/85">
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                <a
                  href={getMapsUrls(settings.googleMapsEmbedUrl).linkUrl || `https://www.google.com/maps?q=${encodeURIComponent(settings.footerAddress)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  {settings.footerAddress}
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-accent flex-shrink-0" />
                <span>{settings.footerPhone}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-accent flex-shrink-0" />
                <a href={`mailto:${settings.footerEmail}`} className="hover:text-accent transition-colors">{settings.footerEmail}</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary/20 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-xs text-cream/50 font-light">
          <p>&copy; {new Date().getFullYear()} TRINITY ORGANICS. All Rights Reserved. Pure Wood-Pressed Oils.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/about" className="hover:text-accent">About Us</Link>
            <Link to="/contact" className="hover:text-accent">Contact Support</Link>
            <a href="#" className="hover:text-accent">Shipping & Returns</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
