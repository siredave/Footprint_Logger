const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    activityName: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: ['Transport', 'Food', 'Energy', 'Other'],
    },
    amount: {
      type: Number,
      required: false,
    },
    distance: {
      type: Number,
      default: 0,
    },
    duration: {
      type: Number,
      default: 0,
    },
    type: {
      type: String, // Store detailed type (e.g., 'driving', 'flight')
      trim: true,
    },
    co2Value: {
      type: Number,
      required: true, // Calculated total CO2
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Activity', activitySchema);
