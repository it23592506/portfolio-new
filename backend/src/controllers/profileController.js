const { getProfile, upsertProfile, updateProfilePhoto, createMediaRecord, resolveUploadUrl } = require('../models/portfolioModel');

async function getPublicProfile(req, res, next) {
  try {
    const profile = await getProfile();
    return res.json({ profile });
  } catch (error) {
    return next(error);
  }
}

async function updatePublicProfile(req, res, next) {
  try {
    const profile = await upsertProfile(req.body);
    return res.json({ message: 'Profile updated successfully', profile });
  } catch (error) {
    return next(error);
  }
}

async function uploadProfilePhoto(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Photo file is required' });
    }

    const photoUrl = resolveUploadUrl(req.file.filename, 'profile');
    await createMediaRecord({
      filename: req.file.filename,
      original_name: req.file.originalname,
      url: photoUrl,
      size: req.file.size,
      mime_type: req.file.mimetype,
    });

    const profile = await updateProfilePhoto(photoUrl);
    return res.json({ message: 'Photo uploaded successfully', url: photoUrl, profile });
  } catch (error) {
    return next(error);
  }
}

module.exports = { getPublicProfile, updatePublicProfile, uploadProfilePhoto };