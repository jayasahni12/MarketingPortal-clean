const mongoose = require('mongoose');

const adAnalyticsSchema = new mongoose.Schema({
  adId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Ad',
    required: true
  },
  location: {
    type: String,
    required: true,
    trim: true
  },
  impressions: {
    type: Number,
    default: 0
  },
  clicks: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Compound index to ensure unique combination of adId and location
adAnalyticsSchema.index({ adId: 1, location: 1 }, { unique: true });

module.exports = mongoose.model('AdAnalytics', adAnalyticsSchema);
