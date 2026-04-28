const fs = require('fs');
const path = require('path');
const {
  listMedia,
  createMediaRecord,
  deleteMediaRecord,
  removeFileIfExists,
  resolveUploadUrl,
} = require('../models/portfolioModel');

async function uploadMedia(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'File is required' });
    }

    const folder = req.file.fieldname === 'photo' ? 'profile' : req.file.fieldname === 'image' ? 'projects' : 'media';
    const url = resolveUploadUrl(req.file.filename, folder);
    const record = await createMediaRecord({
      filename: req.file.filename,
      original_name: req.file.originalname,
      url,
      size: req.file.size,
      mime_type: req.file.mimetype,
    });

    return res.status(201).json({ message: 'File uploaded successfully', media: record });
  } catch (error) {
    return next(error);
  }
}

async function getMedia(req, res, next) {
  try {
    const media = await listMedia();
    return res.json({ media });
  } catch (error) {
    return next(error);
  }
}

async function deleteMedia(req, res, next) {
  try {
    const media = await deleteMediaRecord(req.params.id);
    if (!media) {
      return res.status(404).json({ message: 'Media file not found' });
    }

    removeFileIfExists(media.url);
    return res.json({ message: 'Media deleted successfully' });
  } catch (error) {
    return next(error);
  }
}

module.exports = { uploadMedia, getMedia, deleteMedia };