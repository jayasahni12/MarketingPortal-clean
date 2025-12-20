const express = require('express');
const Ad = require('../models/Ad');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// Get all ads (public - for users) with optional location targeting
router.get('/', async (req, res) => {
  try {
    const { location } = req.query;
    let query = { status: 'active' };
    
    // If location is provided, match ads for that location OR 'All' (case insensitive)
    if (location && location !== 'All') {
      const locationRegex = new RegExp(`^${location}$`, 'i');
      query.$or = [
         { targetLocation: { $regex: /^All$/i } },
         { targetLocation: { $regex: locationRegex } }
      ];
      // Note: We remove the direct targetLocation query and use $or explicitly for better control
      delete query.targetLocation;
    }

    // Filter expired ads
    const now = new Date();
    query.endDate = { $gte: now };

    const ads = await Ad.find(query)
      .populate('createdBy', 'name email')
      .sort({ priority: -1, createdAt: -1 });
    res.json(ads);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all ads (admin - includes all statuses)
router.get('/admin/all', adminAuth, async (req, res) => {
  try {
    const ads = await Ad.find()
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });
    res.json(ads);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get location analytics for a specific ad (admin only)
router.get('/admin/analytics/:adId', adminAuth, async (req, res) => {
  try {
    const AdAnalytics = require('../models/AdAnalytics');
    const analytics = await AdAnalytics.find({ adId: req.params.adId });
    res.json(analytics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get ad by ID
router.get('/:id', async (req, res) => {
  try {
    const ad = await Ad.findById(req.params.id).populate('createdBy', 'name email');
    if (!ad) {
      return res.status(404).json({ message: 'Ad not found' });
    }
    res.json(ad);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create ad (admin only)
router.post('/', adminAuth, async (req, res) => {
  try {
    const ad = new Ad({
      ...req.body,
      createdBy: req.user._id
    });
    await ad.save();
    await ad.populate('createdBy', 'name email');
    res.status(201).json(ad);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update ad (admin only)
router.put('/:id', adminAuth, async (req, res) => {
  try {
    const ad = await Ad.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('createdBy', 'name email');
    
    if (!ad) {
      return res.status(404).json({ message: 'Ad not found' });
    }
    
    res.json(ad);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete ad (admin only)
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    const ad = await Ad.findByIdAndDelete(req.params.id);
    if (!ad) {
      return res.status(404).json({ message: 'Ad not found' });
    }
    res.json({ message: 'Ad deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Track ad click
router.post('/:id/click', auth, async (req, res) => {
  try {
    const adId = req.params.id;
    // user is available from auth middleware
    const userLocation = req.user.profile?.location || 'Unknown';

    // 1. Update main Ad document (total count)
    const ad = await Ad.findByIdAndUpdate(
      adId,
      { $inc: { clicks: 1 } },
      { new: true }
    );

    if (!ad) {
      return res.status(404).json({ message: 'Ad not found' });
    }

    // 2. Update AdAnalytics (location-wise count)
    // We try to find a record for this Ad + Location. If not found, create one.
    const AdAnalytics = require('../models/AdAnalytics');
    await AdAnalytics.findOneAndUpdate(
      { adId, location: userLocation },
      { $inc: { clicks: 1 } },
      { upsert: true, new: true }
    );

    res.json({ message: 'Click tracked' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Track ad impression
router.post('/:id/impression', auth, async (req, res) => {
  try {
    const adId = req.params.id;
    // user is available from auth middleware
    const userLocation = req.user.profile?.location || 'Unknown';

    // 1. Update main Ad document (total count)
    const ad = await Ad.findByIdAndUpdate(
      adId,
      { $inc: { impressions: 1 } },
      { new: true }
    );

    if (!ad) {
      return res.status(404).json({ message: 'Ad not found' });
    }

    // 2. Update AdAnalytics (location-wise count)
    const AdAnalytics = require('../models/AdAnalytics');
    await AdAnalytics.findOneAndUpdate(
      { adId, location: userLocation },
      { $inc: { impressions: 1 } },
      { upsert: true, new: true }
    );

    res.json({ message: 'Impression tracked' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

