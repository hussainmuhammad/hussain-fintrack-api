const { validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const admin = require('../configs/firebase');

const User = require('../models/User');

// GET(public) /auth
exports.getAuth = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    console.log(err);
    res.status(500).json({ errors: [{ msg: 'Server Error' }] });
  }
};

// POST(public) /auth
exports.postAuth = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email: email });
    if (!user) {
      return res.status(400).json({ errors: [{ msg: 'Invalid credentials' }] });
    }
    if (!user.password) {
      return res.status(400).json({ errors: [{ msg: 'Please sign in with Google' }] });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ errors: [{ msg: 'Invalid credentials' }] });
    }

    const payload = {
      user: {
        id: user.id,
      },
    };
    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      // { expiresIn: 3600 },
      (err, token) => {
        if (err) throw err;
        res.status(200).json({ token });
      }
    );
  } catch (err) {
    console.log(err);
    res.status(500).json({ errors: [{ msg: 'Server Error' }] });
  }
};

// PUT(private) /auth/email
exports.putEmail = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    console.log(errors);
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    let user = await User.find({ _id: req.user.id });
    if (!user) {
      return res.status(404).json({ msg: 'User with that id does not exist' });
    }

    // dublicate name
    const emialDublicates = await User.find({ email: req.body.email });
    if (
      emialDublicates.length === 1 &&
      emialDublicates[0]._id.toString() !== req.user.id
    ) {
      return res.status(400).json({
        errors: [{ msg: 'User with that email already exists' }],
      });
    }

    await User.findOneAndUpdate(
      { _id: req.user.id },
      { email: req.body.email },
      { useFindAndModify: false }
    );

    return res.status(201).json({ msg: 'Updated email' });
  } catch (err) {
    console.log(err);
    res.status(500).send('Server error');
  }
};

// PUT(private) /auth/password
exports.putPassword = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const user = await User.findOne({ _id: req.user.id });
    if (!user) {
      return res.status(404).json({ msg: 'User with that id does not exist' });
    }
    if (!user.password) {
      return res.status(400).json({ errors: [{ msg: 'Password not set. Please set a password first.' }] });
    }

    const isMatch = await bcrypt.compare(req.body.oldPassword, user.password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ errors: [{ msg: 'Old password is not correct' }] });
    }

    const salt = await bcrypt.genSalt(10);
    const newPassword = await bcrypt.hash(req.body.password, salt);
    await User.findOneAndUpdate(
      { _id: req.user.id },
      { password: newPassword },
      { useFindAndModify: false }
    );

    return res.status(201).json({ msg: 'Updated password' });
  } catch (err) {
    console.log(err);
    res.status(500).send('Server error');
  }
};

exports.postGoogleAuth = async (req, res) => {
  const { idToken } = req.body;
  if (!idToken || typeof idToken !== 'string') {
    return res.status(400).json({ errors: [{ msg: 'Invalid request' }] });
  }

  try {
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    const { uid, email, name } = decodedToken;

    let user = await User.findOne({
      $or: [{ firebaseUid: uid }, { email: email }],
    });

    if (!user) {
      user = new User({
        email,
        name,
        firebaseUid: uid,
      });
      await user.save();
    } else if (!user.firebaseUid) {
      user.firebaseUid = uid;
      await user.save();
    }
    const payload = {
      user: {
        id: user.id,
      },
    };
    jwt.sign(payload, process.env.JWT_SECRET, (err, token) => {
      if (err) throw err;
      res.status(200).json({ token });
    });
  } catch (err) {
    console.log(err);
    res.status(401).json({ errors: [{ msg: 'Invalid token' }] });
  }
};
