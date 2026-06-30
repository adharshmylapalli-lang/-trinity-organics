const Settings = require('../models/Settings');

// @desc    Get website settings
// @route   GET /api/settings
// @access  Public
const getSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne();

    // If no settings document exists, create a default one
    if (!settings) {
      settings = await Settings.create({});
    }

    return res.json({
      success: true,
      settings,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update website settings
// @route   PUT /api/settings
// @access  Private/Admin
const updateSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne();

    if (!settings) {
      settings = new Settings();
    }

    // Update settings fields
    settings.footerDescription = req.body.footerDescription !== undefined ? req.body.footerDescription : settings.footerDescription;
    settings.footerAddress = req.body.footerAddress !== undefined ? req.body.footerAddress : settings.footerAddress;
    settings.footerPhone = req.body.footerPhone !== undefined ? req.body.footerPhone : settings.footerPhone;
    settings.footerEmail = req.body.footerEmail !== undefined ? req.body.footerEmail : settings.footerEmail;
    settings.instagramLink = req.body.instagramLink !== undefined ? req.body.instagramLink : settings.instagramLink;
    settings.facebookLink = req.body.facebookLink !== undefined ? req.body.facebookLink : settings.facebookLink;
    settings.googleMapsEmbedUrl = req.body.googleMapsEmbedUrl !== undefined ? req.body.googleMapsEmbedUrl : settings.googleMapsEmbedUrl;
    settings.promoBannerText = req.body.promoBannerText !== undefined ? req.body.promoBannerText : settings.promoBannerText;
    settings.promoBannerEnabled = req.body.promoBannerEnabled !== undefined ? req.body.promoBannerEnabled : settings.promoBannerEnabled;
    settings.metaPixelId = req.body.metaPixelId !== undefined ? req.body.metaPixelId : settings.metaPixelId;
    if (req.body.promotions !== undefined) {
      if (Array.isArray(req.body.promotions)) {
        settings.promotions = req.body.promotions.filter(
          (promo) => typeof promo === 'string' && promo.trim() !== ''
        );
      } else {
        settings.promotions = [];
      }
    }
    if (req.body.socialLinks !== undefined) {
      if (Array.isArray(req.body.socialLinks)) {
        settings.socialLinks = req.body.socialLinks.filter(
          (link) => link &&
            typeof link.platform === 'string' &&
            typeof link.url === 'string' &&
            link.platform.trim() !== '' &&
            link.url.trim() !== ''
        );
      } else {
        settings.socialLinks = [];
      }
    }
    if (req.body.navLinks !== undefined) {
      if (Array.isArray(req.body.navLinks)) {
        settings.navLinks = req.body.navLinks.filter(
          (link) => link &&
            typeof link.label === 'string' &&
            typeof link.path === 'string' &&
            link.label.trim() !== '' &&
            link.path.trim() !== ''
        );
      } else {
        settings.navLinks = [];
      }
    }
    if (req.body.footerLinks !== undefined) {
      if (Array.isArray(req.body.footerLinks)) {
        settings.footerLinks = req.body.footerLinks.filter(
          (link) => link &&
            typeof link.label === 'string' &&
            typeof link.path === 'string' &&
            link.label.trim() !== '' &&
            link.path.trim() !== ''
        );
      } else {
        settings.footerLinks = [];
      }
    }

    const updatedSettings = await settings.save();

    return res.json({
      success: true,
      settings: updatedSettings,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getSettings,
  updateSettings,
};
