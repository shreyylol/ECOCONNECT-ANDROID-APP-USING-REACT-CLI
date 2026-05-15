const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Industry = require('../models/Industry');
const {JWT_SECRET} = require('../config/env');

const formatUser = user => ({
  _id: user._id,
  email: user.email,
  fullName: user.fullName,
  role: user.role,
  phone: user.phone,
  avatarLabel: user.avatarLabel,
  avatarTone: user.avatarTone,
  companyName: user.companyName,
});

const createToken = userId => jwt.sign({userId}, JWT_SECRET, {expiresIn: '7d'});

const avatarPalette = ['#D8F3E7', '#DCEBFF', '#FFE8CC', '#F7D7E7', '#E4DEF9'];

exports.register = async (req, res, next) => {
  try {
    const {
      fullName,
      email,
      password,
      phone,
      role = 'user',
      companyName,
      whatsappNumber,
      address,
      latitude,
      longitude,
      supportedWasteTypes = [],
    } = req.body;

    const existingUser = await User.findOne({email});
    if (existingUser) {
      const error = new Error('An account with this email already exists.');
      error.statusCode = 409;
      throw error;
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const avatarLabel = fullName
      .split(' ')
      .map(part => part[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
    const avatarTone = avatarPalette[fullName.length % avatarPalette.length];

    const user = await User.create({
      fullName,
      email,
      passwordHash,
      phone,
      role,
      avatarLabel,
      avatarTone,
      companyName,
      whatsappNumber,
      address,
      location: {
        latitude,
        longitude,
      },
      supportedWasteTypes,
    });

    if (role === 'industry') {
      await Industry.create({
        ownerUser: user._id,
        companyName,
        description: `${companyName} collects recyclable and reusable waste through EcoConnect.`,
        address,
        whatsappNumber,
        supportedWasteTypes,
        location: {
          latitude,
          longitude,
        },
      });
    }

    res.status(201).json({
      token: createToken(user._id),
      user: formatUser(user),
    });
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const {email, password} = req.body;
    const user = await User.findOne({email});
    if (!user) {
      const error = new Error('Invalid email or password.');
      error.statusCode = 401;
      throw error;
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      const error = new Error('Invalid email or password.');
      error.statusCode = 401;
      throw error;
    }

    res.json({
      token: createToken(user._id),
      user: formatUser(user),
    });
  } catch (error) {
    next(error);
  }
};

exports.me = async (req, res) => {
  res.json({user: formatUser(req.user)});
};
