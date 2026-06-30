import { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle } from 'lucide-react';
import { getMapsUrls } from '../utils/maps';
import { API_URL } from '../utils/apiConfig';

// getMapsUrls helper imported from utils/maps

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [settings, setSettings] = useState({
    footerAddress: '123 Ghani Street, Gandhipuram, Coimbatore, Tamil Nadu, 641001',
    footerPhone: '+91 98765 43210',
    footerEmail: 'support@trinityorganics.in',
    googleMapsEmbedUrl: ''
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
        console.error('Failed to fetch contact settings:', err);
      }
    };
    fetchSettings();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    console.log('Contact inquiry:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const mapsData = getMapsUrls(settings.googleMapsEmbedUrl);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-left">
      {/* Title */}
      <div className="text-center space-y-4 max-w-xl mx-auto mb-16">
        <span className="text-accent font-bold uppercase tracking-widest text-xs">Get In Touch</span>
        <h1 className="text-4xl font-extrabold text-primary font-heading">We'd Love to Hear From You</h1>
        <div className="h-1 w-20 bg-accent mx-auto" />
        <p className="text-xs sm:text-sm text-secondary font-light">
          Have questions about our wood-pressed oils, extraction process, or bulk orders? Reach out to our team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Contact Info Details */}
        <div className="lg:col-span-1 space-y-6">
          <h3 className="font-heading text-xl font-bold text-primary mb-6">Contact Information</h3>
          
          <div className="flex items-start space-x-4 bg-white p-5 rounded-2xl border border-cream-dark shadow-sm">
            <div className="p-3 bg-primary/10 rounded-xl text-primary flex-shrink-0">
              <MapPin className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-heading text-sm font-bold text-charcoal mb-1">Our Location</h4>
              <a
                href={mapsData.linkUrl || `https://www.google.com/maps?q=${encodeURIComponent(settings.footerAddress)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-primary hover:text-accent font-bold leading-relaxed transition-colors duration-200"
              >
                {settings.footerAddress}
              </a>
            </div>
          </div>

          <div className="flex items-start space-x-4 bg-white p-5 rounded-2xl border border-cream-dark shadow-sm">
            <div className="p-3 bg-primary/10 rounded-xl text-primary flex-shrink-0">
              <Phone className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-heading text-sm font-bold text-charcoal mb-1">Call Us</h4>
              <p className="text-xs text-charcoal/70 leading-relaxed font-light">{settings.footerPhone}</p>
              <p className="text-[10px] text-secondary font-light">Support available Mon-Sat, 9AM-6PM IST</p>
            </div>
          </div>

          <div className="flex items-start space-x-4 bg-white p-5 rounded-2xl border border-cream-dark shadow-sm">
            <div className="p-3 bg-primary/10 rounded-xl text-primary flex-shrink-0">
              <Mail className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-heading text-sm font-bold text-charcoal mb-1">Email Us</h4>
              <p className="text-xs text-charcoal/70 leading-relaxed font-light">{settings.footerEmail}</p>
            </div>
          </div>

          <div className="flex items-start space-x-4 bg-white p-5 rounded-2xl border border-cream-dark shadow-sm">
            <div className="p-3 bg-primary/10 rounded-xl text-primary flex-shrink-0">
              <Clock className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-heading text-sm font-bold text-charcoal mb-1">Working Hours</h4>
              <p className="text-xs text-charcoal/70 leading-relaxed font-light">Monday - Saturday: 9:00 AM - 6:00 PM</p>
              <p className="text-xs text-charcoal/70 leading-relaxed font-light">Sunday: Closed</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-cream-dark shadow-premium">
          <h3 className="font-heading text-xl font-bold text-primary mb-6">Send Us a Message</h3>

          {submitted ? (
            <div className="bg-green-50 border border-green-200 text-green-800 p-6 rounded-2xl flex flex-col items-center text-center space-y-3">
              <CheckCircle className="h-10 w-10 text-primary" />
              <h4 className="font-heading text-lg font-bold">Inquiry Sent Successfully!</h4>
              <p className="text-xs text-green-700/80 leading-relaxed max-w-sm">
                Thank you for contacting Trinity Organics. Our customer service representatives will review your message and reply via email or phone within 24 hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-2 px-5 py-2.5 bg-primary text-white hover:bg-accent hover:text-primary-dark font-bold text-xs rounded-full transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-secondary uppercase tracking-wider">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 bg-cream border border-cream-dark text-charcoal rounded-xl text-xs focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-secondary uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 bg-cream border border-cream-dark text-charcoal rounded-xl text-xs focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-secondary uppercase tracking-wider">Phone Number (Optional)</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="w-full px-4 py-3 bg-cream border border-cream-dark text-charcoal rounded-xl text-xs focus:outline-none focus:border-primary"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-secondary uppercase tracking-wider">Message</label>
                <textarea
                  name="message"
                  required
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  className="w-full px-4 py-3 bg-cream border border-cream-dark text-charcoal rounded-xl text-xs focus:outline-none focus:border-primary"
                />
              </div>

              <button
                type="submit"
                className="w-full md:w-auto px-8 py-4 bg-primary hover:bg-accent text-white hover:text-primary-dark font-bold text-xs uppercase tracking-wider rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Send Inquiry
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Google Maps Store Location */}
      {mapsData.embedUrl && (
        <div className="mt-16 bg-white p-6 sm:p-8 rounded-3xl border border-cream-dark shadow-premium">
          <h3 className="font-heading text-xl font-bold text-primary mb-6">Find Our Store Location</h3>
          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full rounded-2xl overflow-hidden shadow-inner border border-cream-dark">
            <iframe
              src={mapsData.embedUrl}
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Store Google Maps Location"
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
}
