const jwt = require('jsonwebtoken');
const User = require('../models/User');
const {JWT_SECRET} = require('../config/env');

const auth = async (req, _res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) {
      const error = new Error('Authentication token is missing.');
      error.statusCode = 401;
      throw error;
    }

    const token = header.replace('Bearer ', '');
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.userId);

    if (!user) {
      const error = new Error('Authenticated user not found.');
      error.statusCode = 401;
      throw error;
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};

const requireRole = role => (req, _res, next) => {
  if (req.user?.role !== role) {
    const error = new Error(`This route requires ${role} access.`);
    error.statusCode = 403;
    return next(error);
  }

  return next();
};

module.exports = {auth, requireRole};
