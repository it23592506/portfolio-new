const { listTestimonials, createTestimonial, updateTestimonial, deleteTestimonial } = require('../models/portfolioModel');

async function getTestimonials(req, res, next) {
  try {
    const testimonials = await listTestimonials();
    return res.json({ testimonials });
  } catch (error) {
    return next(error);
  }
}

async function createNewTestimonial(req, res, next) {
  try {
    const testimonial = await createTestimonial(req.body);
    return res.status(201).json({ message: 'Testimonial created successfully', testimonial });
  } catch (error) {
    return next(error);
  }
}

async function updateExistingTestimonial(req, res, next) {
  try {
    const testimonial = await updateTestimonial(req.params.id, req.body);
    if (!testimonial) {
      return res.status(404).json({ message: 'Testimonial not found' });
    }
    return res.json({ message: 'Testimonial updated successfully', testimonial });
  } catch (error) {
    return next(error);
  }
}

async function deleteExistingTestimonial(req, res, next) {
  try {
    const testimonial = await deleteTestimonial(req.params.id);
    if (!testimonial) {
      return res.status(404).json({ message: 'Testimonial not found' });
    }
    return res.json({ message: 'Testimonial deleted successfully' });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getTestimonials,
  createNewTestimonial,
  updateExistingTestimonial,
  deleteExistingTestimonial,
};