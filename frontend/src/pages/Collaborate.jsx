import React, { useState } from 'react';
import { User, Mail, Phone, FileText, CheckCircle, Loader2 } from 'lucide-react';
import { API_URL } from '../utils/apiConfig';

export default function Collaborate() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: '',
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    // Validation
    if (!formData.fullName.trim()) {
      setError('Full Name is required.');
      setIsSubmitting(false);
      return;
    }
    if (!formData.email.trim()) {
      setError('Mail Account (Email) is required.');
      setIsSubmitting(false);
      return;
    }
    if (!formData.phone.trim()) {
      setError('Mobile Number is required.');
      setIsSubmitting(false);
      return;
    }
    if (!formData.message.trim()) {
      setError('Collaboration proposal message is required.');
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await fetch(`${API_URL}/collab`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          email: formData.email.trim().toLowerCase(),
          phone: formData.phone.trim(),
          message: formData.message.trim(),
        }),
      });

      const data = await res.json();

      if (data.success) {
        setSuccess(true);
        setFormData({ fullName: '', email: '', phone: '', message: '' });
      } else {
        setError(data.message || 'Failed to submit collaboration request.');
      }
    } catch (err) {
      setError('An error occurred. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-left">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-primary to-primary-dark rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-lg mb-12">
        <div className="relative z-10 max-w-xl space-y-4">
          <span className="bg-accent/20 border border-accent/30 text-accent font-bold uppercase tracking-widest text-[10px] px-3 py-1 rounded-full">
            Partnership & Growth
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-heading tracking-wide">
            Collaborate With Us
          </h1>
          <p className="text-cream-light/80 text-xs sm:text-sm font-light leading-relaxed">
            Are you a retail outlet, distributor, organic food store, influencer, or home chef? 
            Partner with Trinity Organics to bring the purity of traditional wood-pressed oils to more kitchens.
          </p>
        </div>
        <div className="absolute right-8 bottom-0 opacity-10 pointer-events-none transform translate-y-6 hidden sm:block">
          <User className="h-64 w-64" />
        </div>
      </div>

      {/* Main Submission Form */}
      <div className="bg-white rounded-3xl border border-cream-dark p-8 sm:p-10 shadow-premium max-w-3xl mx-auto">
        {success ? (
          <div className="py-8 text-center space-y-4 flex flex-col items-center">
            <div className="p-4 bg-green-50 rounded-full text-primary border border-green-200">
              <CheckCircle className="h-16 w-16" />
            </div>
            <h2 className="font-heading text-2xl font-bold text-primary">Application Submitted!</h2>
            <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed max-w-md mx-auto font-light">
              Thank you for expressing interest in collaborating with Trinity Organics. 
              Your submission has been sent directly to our administration team. We will review your profile and contact you soon.
            </p>
            <button
              onClick={() => setSuccess(false)}
              className="mt-6 px-8 py-3.5 bg-primary hover:bg-accent text-white hover:text-primary-dark font-bold text-xs uppercase tracking-wider rounded-full transition-all duration-300 shadow-md"
            >
              Submit Another Inquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <h3 className="font-heading text-lg font-bold text-primary border-b border-cream-dark pb-3">
              Collaboration Request Form
            </h3>

            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md">
                <p className="text-xs text-red-700 font-medium">{error}</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-secondary uppercase tracking-wider block">
                  Full Name *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-secondary/60">
                    <User className="h-4 w-4" />
                  </span>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="E.g. Adharsh Kumar"
                    className="w-full pl-10 pr-4 py-3 bg-cream/20 border border-cream-dark text-charcoal rounded-xl text-xs focus:outline-none focus:border-primary shadow-inner h-11"
                  />
                </div>
              </div>

              {/* Mail Account */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-secondary uppercase tracking-wider block">
                  Mail Account / Email *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-secondary/60">
                    <Mail className="h-4 w-4" />
                  </span>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@email.com"
                    className="w-full pl-10 pr-4 py-3 bg-cream/20 border border-cream-dark text-charcoal rounded-xl text-xs focus:outline-none focus:border-primary shadow-inner h-11"
                  />
                </div>
              </div>
            </div>

            {/* Mobile Number */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-secondary uppercase tracking-wider block">
                Mobile Number / Phone *
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-secondary/60">
                  <Phone className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="E.g. 9876543210"
                  className="w-full pl-10 pr-4 py-3 bg-cream/20 border border-cream-dark text-charcoal rounded-xl text-xs focus:outline-none focus:border-primary shadow-inner h-11"
                />
              </div>
            </div>

            {/* Message */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-secondary uppercase tracking-wider block">
                Collaboration Proposal Details *
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 pt-3.5 flex items-start text-secondary/60">
                  <FileText className="h-4 w-4" />
                </span>
                <textarea
                  name="message"
                  required
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your store, business, following, or ideas on how we can work together..."
                  className="w-full pl-10 pr-4 py-3 bg-cream/20 border border-cream-dark text-charcoal rounded-xl text-xs focus:outline-none focus:border-primary shadow-inner"
                />
              </div>
            </div>

            {/* Action Button */}
            <div className="pt-4 border-t border-cream-dark flex justify-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto px-8 py-3.5 bg-primary text-white hover:bg-accent hover:text-primary-dark font-bold text-xs uppercase tracking-wider rounded-full transition-all duration-300 shadow-md hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Submitting Application...</span>
                  </>
                ) : (
                  <span>Submit Collaboration Inquiry</span>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
