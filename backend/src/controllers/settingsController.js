const { getSettings, upsertSetting } = require('../models/portfolioModel');

async function getSiteSettings(req, res, next) {
  try {
    const settings = await getSettings();
    return res.json({ settings });
  } catch (error) {
    return next(error);
  }
}

async function updateSiteSettings(req, res, next) {
  try {
    const entries = Object.entries(req.body || {});
    const updates = await Promise.all(entries.map(([key, value]) => upsertSetting(key, String(value))));
    const settings = await getSettings();
    return res.json({ message: 'Settings updated successfully', settings, updates });
  } catch (error) {
    return next(error);
  }
}

module.exports = { getSiteSettings, updateSiteSettings };