const {
  listProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  incrementProjectViews,
  reorderProjects,
  createMediaRecord,
  resolveUploadUrl,
} = require('../models/portfolioModel');

async function getProjects(req, res, next) {
  try {
    const projects = await listProjects();
    return res.json({ projects });
  } catch (error) {
    return next(error);
  }
}

async function getProject(req, res, next) {
  try {
    const project = await incrementProjectViews(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    return res.json({ project });
  } catch (error) {
    return next(error);
  }
}

async function createNewProject(req, res, next) {
  try {
    const project = await createProject(req.body);
    return res.status(201).json({ message: 'Project created successfully', project });
  } catch (error) {
    return next(error);
  }
}

async function updateExistingProject(req, res, next) {
  try {
    const project = await updateProject(req.params.id, req.body);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    return res.json({ message: 'Project updated successfully', project });
  } catch (error) {
    return next(error);
  }
}

async function deleteExistingProject(req, res, next) {
  try {
    const deleted = await deleteProject(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Project not found' });
    }
    return res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    return next(error);
  }
}

async function uploadProjectImage(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Image file is required' });
    }

    const imageUrl = resolveUploadUrl(req.file.filename, 'projects');
    await createMediaRecord({
      filename: req.file.filename,
      original_name: req.file.originalname,
      url: imageUrl,
      size: req.file.size,
      mime_type: req.file.mimetype,
    });

    const project = await updateProject(req.params.id, { image_url: imageUrl });
    return res.json({ message: 'Project image uploaded successfully', url: imageUrl, project });
  } catch (error) {
    return next(error);
  }
}

async function reorderProjectList(req, res, next) {
  try {
    const projects = await reorderProjects(req.body.items || []);
    return res.json({ message: 'Projects reordered successfully', projects });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getProjects,
  getProject,
  createNewProject,
  updateExistingProject,
  deleteExistingProject,
  uploadProjectImage,
  reorderProjectList,
};