import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Menu, X, Leaf, MapPin, Sun, Moon, Home, Image, Info, Phone, Users, LayoutDashboard, ChevronLeft, ChevronRight
} from 'lucide-react';
import { getMapsUrls } from '../utils/maps';
import { API_URL } from '../utils/apiConfig';

const getSocialIcon = (platform, className = "h-4 w-4") => {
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

const getIconForPath = (path, HomeIcon = Home, GalleryIcon = Image, InfoIcon = Info, PhoneIcon = Phone, UsersIcon = Users) => {
  const p = (path || '').toLowerCase().trim();
  if (p === '/' || p.includes('home')) return HomeIcon;
  if (p.includes('gallery')) return GalleryIcon;
  if (p.includes('shop')) return GalleryIcon;
  if (p.includes('about')) return InfoIcon;
  if (p.includes('contact')) return PhoneIcon;
  if (p.includes('collab')) return UsersIcon;
  return InfoIcon;
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(localStorage.getItem('sidebar_collapsed') === 'true');
  const location = useLocation();

  const [settings, setSettings] = useState({
    promoBannerText: '',
    promoBannerEnabled: false,
    instagramLink: '',
    facebookLink: '',
    socialLinks: [],
    googleMapsEmbedUrl: ''
  });

  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const { isAdmin } = useAuth();
  const adminPanelUrl = '/admin';

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const toggleSidebar = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem('sidebar_collapsed', String(next));
      // Dispatch custom event to notify other layout containers to adjust if needed
      window.dispatchEvent(new Event('sidebarCollapseChange'));
      return next;
    });
  };

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch(`${API_URL}/settings`);
        const data = await res.json();
        if (data.success && data.settings) {
          setSettings(data.settings);
        }
      } catch (err) {
        console.error('Navbar settings error:', err);
      }
    };
    fetchSettings();
  }, []);

  const isActive = (path) => {
    return location.pathname === path ? 'text-accent font-semibold bg-white/5' : 'text-cream/90 hover:text-accent transition-colors';
  };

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

  const navLinks = (settings.navLinks && settings.navLinks.length > 0)
    ? settings.navLinks
        .filter((link) => {
          const normalizedPath = (link.path || '').toLowerCase();
          const labelText = (link.label || '').toLowerCase();
          return !(
            normalizedPath.includes('/login') ||
            normalizedPath.includes('/cart') ||
            normalizedPath.includes('/checkout') ||
            normalizedPath.includes('/my-orders') ||
            normalizedPath.includes('/profile') ||
            normalizedPath.includes('/admin') ||
            labelText.includes('login') ||
            labelText.includes('cart') ||
            labelText.includes('checkout') ||
            labelText.includes('order') ||
            labelText.includes('profile')
          );
        })
        .map(link => {
          const normalizedPath = (link.path || '').trim().toLowerCase();
          const path = normalizedPath === '/shop' ? '/gallery' : link.path;
          const label = typeof link.label === 'string' && link.label.toLowerCase().includes('shop')
            ? 'Gallery Showcase'
            : link.label;
          return {
            path,
            label,
            icon: getIconForPath(path, Home, Image, Info, Phone, Users)
          };
        })
    : [
        { path: '/', label: 'Home', icon: Home },
        { path: '/gallery', label: 'Gallery Showcase', icon: Image },
        { path: '/about', label: 'About Us', icon: Info },
        { path: '/contact', label: 'Contact', icon: Phone },
        { path: '/collaborate', label: 'Collaborate', icon: Users },
      ];

  return (
    <nav className={`w-full relative ${isCollapsed ? 'md:w-20' : 'md:w-64'} md:h-screen md:sticky md:top-0 bg-primary-dark border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-between z-50 transition-all duration-300`}>
      {/* Collapse / Expand Toggle Button (Desktop Only) */}
      <button
        onClick={toggleSidebar}
        className="hidden md:flex absolute top-6 -right-3.5 bg-primary hover:bg-accent border border-white/10 text-white hover:text-primary-dark rounded-full p-1.5 shadow-md transition-all duration-300 focus:outline-none z-55 cursor-pointer"
        title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
      >
        {isCollapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
      </button>

      <div className="flex flex-col flex-grow">

        {/* Top Header / Sidebar Main Container */}
        <div className={`flex flex-row md:flex-col justify-between items-center ${isCollapsed ? 'md:items-center' : 'md:items-stretch'} h-16 md:h-auto px-4 sm:px-6 md:px-4 md:py-6 w-full flex-grow-0`}>
          
          {/* Logo Section */}
          <div className={`flex items-center space-x-3 md:flex-col ${isCollapsed ? 'md:items-center' : 'md:items-start'} md:space-x-0 md:space-y-4`}>
            <Link to="/" className="flex items-center space-x-2 group">
              <Leaf className="h-6 w-6 text-accent group-hover:rotate-12 transition-transform duration-300" />
              {!isCollapsed && (
                <span className="font-heading text-lg font-bold tracking-widest text-white block">TRINITY</span>
              )}
            </Link>
            {settings.googleMapsEmbedUrl && (
              isCollapsed ? (
                <a
                  href={getMapsUrls(settings.googleMapsEmbedUrl).linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1 bg-accent/15 border border-accent/30 text-accent rounded-full hover:bg-accent/25 transition-all duration-300"
                  title="View our location on Google Maps"
                >
                  <MapPin className="h-3.5 w-3.5" />
                </a>
              ) : (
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
              )
            )}
          </div>

          {/* Mobile Action Controls */}
          <div className="flex items-center space-x-3 md:hidden">
            {/* Theme Toggle Mobile */}
            <button
              onClick={toggleTheme}
              className="p-2 text-cream/90 hover:text-accent rounded-full transition-colors focus:outline-none"
              title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
            >
              {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>

            {/* Menu Toggle Mobile */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-cream/90 hover:text-accent hover:bg-primary/20 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex flex-col space-y-4 mt-10 w-full">
            {navLinks.map((link) => {
              const LinkIcon = link.icon;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`${isActive(link.path)} text-xs uppercase tracking-widest font-semibold flex items-center ${isCollapsed ? 'justify-center py-2.5 px-0' : 'space-x-3 py-2 px-3'} rounded-lg hover:bg-white/5 transition-all`}
                  title={isCollapsed ? link.label : ""}
                >
                  <LinkIcon className="h-5 w-5 flex-shrink-0 text-accent" />
                  {!isCollapsed && (
                    <span className="transition-opacity duration-300 truncate">{link.label}</span>
                  )}
                </Link>
              );
            })}
            {isAdmin && !isCollapsed && (
              <div className="pt-6 border-t border-white/10">
                <a
                  href={adminPanelUrl}
                  className="flex items-center space-x-3 py-3 px-3 text-xs uppercase tracking-wider font-semibold text-cream/90 hover:text-accent hover:bg-white/5 rounded-lg transition-all"
                >
                  <LayoutDashboard className="h-4 w-4 text-accent" />
                  <span>Admin Panel</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Desktop Footer Action Panel (Sidebar Bottom) */}
      <div className={`hidden md:flex flex-col ${isCollapsed ? 'items-center space-y-5 p-4' : 'space-y-5 p-6'} border-t border-white/10 bg-primary-dark/50`}>
        
        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="flex items-center space-x-3 text-cream/90 hover:text-accent text-xs font-semibold uppercase tracking-wider py-1 focus:outline-none transition-colors"
          title={isCollapsed ? `Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode` : ""}
        >
          {theme === 'light' ? (
            <>
              <Moon className="h-4 w-4 text-accent" />
              {!isCollapsed && <span>Dark Mode</span>}
            </>
          ) : (
            <>
              <Sun className="h-4 w-4 text-accent" />
              {!isCollapsed && <span>Light Mode</span>}
            </>
          )}
        </button>

        {/* Social Media Links */}
        <div className={`flex ${isCollapsed ? 'flex-col space-y-2' : 'flex-row space-x-2'} items-center pt-3 border-t border-white/10 w-full justify-center`}>
          {socialLinksToUse.map((link, idx) => (
            <a
              key={idx}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 bg-white/5 hover:bg-white/10 text-cream/90 hover:text-accent rounded-full transition-all duration-300 hover:scale-105"
              aria-label={link.platform}
              title={link.platform}
            >
              {getSocialIcon(link.platform, "h-3.5 w-3.5")}
            </a>
          ))}
        </div>
      </div>

      {/* Mobile Drawer (Left-Slide Overlay Menu) */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          {/* Overlay Background */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          ></div>
          
          {/* Drawer Content */}
          <div className="relative flex flex-col w-72 max-w-xs h-full bg-primary-dark text-cream shadow-2xl p-6 overflow-y-auto z-50 border-r border-white/10">
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <Link 
                to="/" 
                className="flex items-center space-x-2"
                onClick={() => setIsOpen(false)}
              >
                <Leaf className="h-6 w-6 text-accent" />
                <span className="font-heading text-base font-bold tracking-widest text-white">TRINITY</span>
              </Link>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 text-cream/80 hover:text-accent focus:outline-none"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Drawer Navigation Links */}
            <div className="flex flex-col space-y-4 py-6">
              {navLinks.map((link) => {
                const DrawerIcon = link.icon;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center space-x-3 py-2 text-sm font-semibold uppercase tracking-wider hover:text-accent transition-colors"
                  >
                    <DrawerIcon className="h-5 w-5 text-accent" />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* Drawer Bottom Actions */}
            <div className="mt-auto pt-6 border-t border-white/10 space-y-5">
              {/* Theme Toggle Mobile Drawer */}
              <button
                onClick={() => {
                  toggleTheme();
                  setIsOpen(false);
                }}
                className="flex items-center space-x-3 text-cream/90 hover:text-accent text-xs font-semibold uppercase tracking-wider py-1 focus:outline-none transition-colors"
              >
                {theme === 'light' ? (
                  <>
                    <Moon className="h-5 w-5 text-accent" />
                    <span>Dark Mode</span>
                  </>
                ) : (
                  <>
                    <Sun className="h-5 w-5 text-accent" />
                    <span>Light Mode</span>
                  </>
                )}
              </button>

              {/* User Account Mobile */}
              {/* Drawer Social Links */}
              <div className="flex items-center space-x-3 pt-3">
                {socialLinksToUse.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 bg-white/5 hover:bg-white/10 text-cream/90 hover:text-accent rounded-full transition-all duration-300"
                    onClick={() => setIsOpen(false)}
                    aria-label={link.platform}
                  >
                    {getSocialIcon(link.platform, "h-4 w-4")}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
