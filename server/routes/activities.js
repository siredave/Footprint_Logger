const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Activity = require('../models/Activity');

// @route   POST api/activities
// @desc    Add new activity
// @access  Private
router.post('/', auth, async (req, res) => {
  const { activityName, category, amount, co2Value, date, type, distance, duration } = req.body;

  try {
    let finalCO2 = co2Value;
    let finalCategory = category || 'Other';
    let finalName = activityName;

    // Backend calculation logic if co2Value is not provided or if we want to ensure consistency
    if (!finalCO2) {
      switch(type) {
        case 'driving':
          finalCO2 = Number(distance || 0) * 0.2;
          finalCategory = 'Transport';
          break;
        case 'flight':
          finalCO2 = Number(distance || 0) * 0.15;
          finalCategory = 'Transport';
          break;
        case 'public_transport':
          finalCO2 = Number(distance || 0) * 0.05;
          finalCategory = 'Transport';
          break;
        case 'meat_meal':
          finalCO2 = 2.5;
          finalCategory = 'Food';
          break;
        case 'electricity':
          finalCO2 = Number(duration || 0) * 0.4;
          finalCategory = 'Energy';
          break;
        default:
          finalCO2 = Number(amount || 0) * 0.1; // Default fallback
      }
    }

    if (!finalName) {
      finalName = type ? type.charAt(0).toUpperCase() + type.slice(1).replace(/_/g, ' ') : 'New Activity';
    }

    const newActivity = new Activity({
      userId: req.user.id,
      activityName: finalName,
      category: finalCategory,
      amount,
      distance,
      duration,
      type,
      co2Value: finalCO2,
      date: date ? new Date(date) : new Date()
    });

    const activity = await newActivity.save();
    res.json(activity);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/activities
// @desc    Get all user activities
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const activities = await Activity.find({ userId: req.user.id }).sort({ date: -1 });
    res.json(activities);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/activities/:id
// @desc    Update activity
// @access  Private
router.put('/:id', auth, async (req, res) => {
  const { activityName, category, amount, co2Value, date } = req.body;

  let activityFields = {};
  if (activityName) activityFields.activityName = activityName;
  if (category) activityFields.category = category;
  if (amount !== undefined) activityFields.amount = amount;
  if (co2Value !== undefined) activityFields.co2Value = co2Value;
  if (date) activityFields.date = new Date(date);

  try {
    let activity = await Activity.findById(req.params.id);

    if (!activity) return res.status(404).json({ msg: 'Activity not found' });

    // Make sure user owns activity
    if (activity.userId.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    activity = await Activity.findByIdAndUpdate(
      req.params.id,
      { $set: activityFields },
      { new: true }
    );

    res.json(activity);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/activities/:id
// @desc    Delete activity
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    let activity = await Activity.findById(req.params.id);

    if (!activity) return res.status(404).json({ msg: 'Activity not found' });

    // Make sure user owns activity
    if (activity.userId.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    await Activity.findByIdAndRemove(req.params.id);

    res.json({ msg: 'Activity removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
