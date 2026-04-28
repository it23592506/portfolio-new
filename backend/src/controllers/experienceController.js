const { listExperience, createExperience, updateExperience, deleteExperience, reorderExperience } = require('../models/portfolioModel');

async function getExperience(req, res, next) {
  try {
    const experience = await listExperience();
    return res.json({ experience });
  } catch (error) {
    return next(error);
  }
}

async function createNewExperience(req, res, next) {
  try {
    const item = await createExperience(req.body);
    return res.status(201).json({ message: 'Experience created successfully', experience: item });
  } catch (error) {
    return next(error);
  }
}

async function updateExistingExperience(req, res, next) {
  try {
    const item = await updateExperience(req.params.id, req.body);
    if (!item) {
      return res.status(404).json({ message: 'Experience not found' });
    }
    return res.json({ message: 'Experience updated successfully', experience: item });
  } catch (error) {
    return next(error);
  }
}

async function deleteExistingExperience(req, res, next) {
  try {
    const item = await deleteExperience(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Experience not found' });
    }
    return res.json({ message: 'Experience deleted successfully' });
  } catch (error) {
    return next(error);
  }
}

async function reorderExperienceList(req, res, next) {
  try {
    const experience = await reorderExperience(req.body.items || []);
    return res.json({ message: 'Experience reordered successfully', experience });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getExperience,
  createNewExperience,
  updateExistingExperience,
  deleteExistingExperience,
  reorderExperienceList,
};