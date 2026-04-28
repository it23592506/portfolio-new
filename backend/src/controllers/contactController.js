const { body } = require('express-validator');
const { sendContactEmail } = require('../config/mailer');
const {
  createContactMessage,
  listContactMessages,
  markContactMessageRead,
  deleteContactMessage,
} = require('../models/portfolioModel');

async function createContact(req, res, next) {
  try {
    const payload = {
      name: req.body.name.trim(),
      email: req.body.email.trim(),
      subject: req.body.subject.trim(),
      message: req.body.message.trim(),
      read: false,
    };

    const message = await createContactMessage(payload);
    await sendContactEmail(payload);

    return res.status(201).json({ message: 'Message sent successfully', data: message });
  } catch (error) {
    return next(error);
  }
}

async function getMessages(req, res, next) {
  try {
    const messages = await listContactMessages();
    return res.json({ messages });
  } catch (error) {
    return next(error);
  }
}

async function markMessageAsRead(req, res, next) {
  try {
    const message = await markContactMessageRead(req.params.id, req.body.read ?? true);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }
    return res.json({ message: 'Message updated successfully', data: message });
  } catch (error) {
    return next(error);
  }
}

async function deleteMessage(req, res, next) {
  try {
    const message = await deleteContactMessage(req.params.id);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }
    return res.json({ message: 'Message deleted successfully' });
  } catch (error) {
    return next(error);
  }
}

const contactValidators = [
  body('name').trim().isLength({ min: 2 }).withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('subject').trim().isLength({ min: 2 }).withMessage('Subject is required'),
  body('message').trim().isLength({ min: 10 }).withMessage('Message must be at least 10 characters long'),
];

module.exports = { createContact, getMessages, markMessageAsRead, deleteMessage, contactValidators };