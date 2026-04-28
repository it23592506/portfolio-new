const { getDashboardStats, getMessageSeries, getProjectViewsSeries } = require('../models/portfolioModel');

async function getDashboardOverview(req, res, next) {
  try {
    const [stats, messages, views] = await Promise.all([
      getDashboardStats(),
      getMessageSeries(),
      getProjectViewsSeries(),
    ]);

    return res.json({
      stats,
      messages,
      views,
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = { getDashboardOverview };