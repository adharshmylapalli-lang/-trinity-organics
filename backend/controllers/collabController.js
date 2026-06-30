const Collab = require('../models/Collab');

// @desc    Submit a collaboration request
// @route   POST /api/collab
// @access  Public
const createCollab = async (req, res) => {
  try {
    const { fullName, email, phone, message } = req.body;

    if (!fullName || !email || !phone || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields (Full Name, Email, Phone, Message)',
      });
    }

    const collab = await Collab.create({
      fullName,
      email,
      phone,
      message,
    });

    return res.status(201).json({
      success: true,
      message: 'Collaboration request submitted successfully!',
      collab,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all collaboration requests
// @route   GET /api/collab
// @access  Private/Admin
const getCollabs = async (req, res) => {
  try {
    const collabs = await Collab.find().sort({ createdAt: -1 });

    return res.json({
      success: true,
      collabs,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update collaboration request status / admin notes
// @route   PUT /api/collab/:id
// @access  Private/Admin
const updateCollab = async (req, res) => {
  try {
    const collab = await Collab.findById(req.params.id);

    if (!collab) {
      return res.status(404).json({
        success: false,
        message: 'Collaboration request not found',
      });
    }

    // Update status and notes if provided
    collab.status = req.body.status !== undefined ? req.body.status : collab.status;
    collab.adminNotes = req.body.adminNotes !== undefined ? req.body.adminNotes : collab.adminNotes;

    const updatedCollab = await collab.save();

    return res.json({
      success: true,
      message: 'Collaboration updated successfully',
      collab: updatedCollab,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createCollab,
  getCollabs,
  updateCollab,
};
