const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { getAdminByEmail, getAdminById } = require('../models/portfolioModel');

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const admin = await getAdminByEmail(email);

    if (!admin) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isValid = await bcrypt.compare(password, admin.password_hash);
    if (!isValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: admin.id, email: admin.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' },
    );

    return res.json({
      token,
      admin: {
        id: admin.id,
        email: admin.email,
      },
    });
  } catch (error) {
    return next(error);
  }
}

async function logout(req, res) {
  return res.json({ message: 'Logged out successfully' });
}

async function me(req, res, next) {
  try {
    const admin = await getAdminById(req.admin.id);
    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    return res.json({ admin });
  } catch (error) {
    return next(error);
  }
}

module.exports = { login, logout, me };