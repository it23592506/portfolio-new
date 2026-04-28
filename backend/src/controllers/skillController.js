const { listSkills, createSkill, updateSkill, deleteSkill, reorderSkills } = require('../models/portfolioModel');

async function getSkills(req, res, next) {
  try {
    const skills = await listSkills();
    return res.json({ skills });
  } catch (error) {
    return next(error);
  }
}

async function createNewSkill(req, res, next) {
  try {
    const skill = await createSkill(req.body);
    return res.status(201).json({ message: 'Skill created successfully', skill });
  } catch (error) {
    return next(error);
  }
}

async function updateExistingSkill(req, res, next) {
  try {
    const skill = await updateSkill(req.params.id, req.body);
    if (!skill) {
      return res.status(404).json({ message: 'Skill not found' });
    }
    return res.json({ message: 'Skill updated successfully', skill });
  } catch (error) {
    return next(error);
  }
}

async function deleteExistingSkill(req, res, next) {
  try {
    const skill = await deleteSkill(req.params.id);
    if (!skill) {
      return res.status(404).json({ message: 'Skill not found' });
    }
    return res.json({ message: 'Skill deleted successfully' });
  } catch (error) {
    return next(error);
  }
}

async function reorderSkillList(req, res, next) {
  try {
    const skills = await reorderSkills(req.body.items || []);
    return res.json({ message: 'Skills reordered successfully', skills });
  } catch (error) {
    return next(error);
  }
}

module.exports = { getSkills, createNewSkill, updateExistingSkill, deleteExistingSkill, reorderSkillList };