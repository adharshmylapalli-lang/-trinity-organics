const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema(
  {
    footerDescription: {
      type: String,
      default: 'Crafting 100% pure, wood-pressed oils using traditional stone and wooden ghani techniques. Health, purity, and heritage in every drop.',
    },
    footerAddress: {
      type: String,
      default: '123 Ghani Street, Gandhipuram, Coimbatore, Tamil Nadu, 641001',
    },
    footerPhone: {
      type: String,
      default: '+91 98765 43210',
    },
    footerEmail: {
      type: String,
      default: 'support@trinityorganics.in',
    },
    instagramLink: {
      type: String,
      default: 'https://www.instagram.com/trinityorganics7?igsh=N3E4enJ4eGhoYzFm',
    },
    facebookLink: {
      type: String,
      default: 'https://www.facebook.com/trinityorganics7',
    },
    googleMapsEmbedUrl: {
      type: String,
      default: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.326848039327!2d76.96342131480282!3d11.01394799216053!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859af2f94b157%3A0x7d6a59bc8bfbf0e2!2sGandhipuram%2C%20Coimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1687440000000!5m2!1sen!2sin',
    },
    promoBannerText: {
      type: String,
      default: 'Welcome to Trinity Organics! Get 10% off your first purchase.',
    },
    promoBannerEnabled: {
      type: Boolean,
      default: false,
    },
    promotions: {
      type: [String],
      default: ['Welcome to Trinity Organics! Get 10% off your first purchase.']
    },
    metaPixelId: {
      type: String,
      default: '',
    },
    socialLinks: {
      type: [
        {
          platform: { type: String, required: true },
          url: { type: String, required: true },
        }
      ],
      default: [
        { platform: 'Instagram', url: 'https://www.instagram.com/trinityorganics7?igsh=N3E4enJ4eGhoYzFm' },
        { platform: 'Facebook', url: 'https://www.facebook.com/trinityorganics7' }
      ]
    },
    navLinks: {
      type: [
        {
          label: { type: String, required: true },
          path: { type: String, required: true }
        }
      ],
      default: [
        { label: 'Home', path: '/' },
        { label: 'Shop Oils', path: '/shop' },
        { label: 'About Us', path: '/about' },
        { label: 'Contact', path: '/contact' },
        { label: 'Collaborate', path: '/collaborate' }
      ]
    },
    footerLinks: {
      type: [
        {
          label: { type: String, required: true },
          path: { type: String, required: true }
        }
      ],
      default: [
        { label: 'Home', path: '/' },
        { label: 'About Us', path: '/about' },
        { label: 'Contact Support', path: '/contact' }
      ]
    }
  },
  {
    timestamps: true,
  }
);

const SettingsModel = mongoose.model('Settings', settingsSchema);

module.exports = new Proxy(SettingsModel, {
  get(target, prop, receiver) {
    if (global.useMockDB) {
      const mockDb = require('../utils/mockDb');
      const mockModel = mockDb.Settings;
      if (mockModel && typeof mockModel[prop] === 'function') {
        return mockModel[prop].bind(mockModel);
      }
      if (mockModel && mockModel[prop] !== undefined) {
        return mockModel[prop];
      }
    }
    const value = Reflect.get(target, prop, receiver);
    return typeof value === 'function' ? value.bind(target) : value;
  },
  construct(target, argumentsList, newTarget) {
    if (global.useMockDB) {
      const mockDb = require('../utils/mockDb');
      const MockModelClass = mockDb.Settings;
      return new MockModelClass(...argumentsList);
    }
    return Reflect.construct(target, argumentsList, newTarget);
  }
});
