const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Activity = require('../models/Activity');

// @route   GET api/dashboard/summary
// @desc    Get dashboard summary for user
// @access  Private
router.get('/summary', auth, async (req, res) => {
  try {
    const activities = await Activity.find({ userId: req.user.id });
    
    let totalEmissions = 0;
    let categoriesBreakdown = {
      Transport: 0,
      Food: 0,
      Energy: 0,
      Other: 0
    };

    activities.forEach(act => {
      totalEmissions += act.co2Value;
      if (categoriesBreakdown[act.category] !== undefined) {
        categoriesBreakdown[act.category] += act.co2Value;
      } else {
        categoriesBreakdown.Other += act.co2Value;
      }
    });

    res.json({
      totalEmissions,
      categoriesBreakdown,
      highestCategory: Object.keys(categoriesBreakdown).reduce((a, b) => categoriesBreakdown[a] > categoriesBreakdown[b] ? a : b)
    });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/dashboard/insights
// @desc    Get insights and tips based on user data
// @access  Private
router.get('/insights', auth, async (req, res) => {
  try {
    const activities = await Activity.find({ userId: req.user.id });
    let categoriesBreakdown = { Transport: 0, Food: 0, Energy: 0, Other: 0 };
    activities.forEach(act => categoriesBreakdown[act.category] += act.co2Value);

    const highestCategory = Object.keys(categoriesBreakdown).reduce((a, b) => categoriesBreakdown[a] > categoriesBreakdown[b] ? a : b);
    
    let recommendation = '';
    if (highestCategory === 'Transport') {
      recommendation = "Transport is your highest emission category. Consider cycling, walking, or using public transport instead of driving. Carpooling is also a great option!";
    } else if (highestCategory === 'Food') {
      recommendation = "Food makes up a large part of your footprint. Switching to plant-based meals a few times a week can drastically reduce your emissions.";
    } else if (highestCategory === 'Energy') {
      recommendation = "Your energy consumption is high. Try unplugging devices when not in use, switching to LED bulbs, and monitoring heating/cooling.";
    } else {
      recommendation = "Keep tracking your activities! Try to reduce overall consumption.";
    }

    res.json({
      topCategory: highestCategory,
      recommendation,
      weeklyGoal: "Reduce total emissions by 5% this week."
    });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
