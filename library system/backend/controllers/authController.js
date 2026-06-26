import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const signToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '2h' });
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = signToken(user._id);
    return res.status(200).json({
      token,
      email: user.email,
      userId: user._id,
      name: user.name,
      mobile: user.mobile,
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ message: 'Server error while logging in.' });
  }
};

export const registerUser = async (req, res) => {
  try {
    const { name, mobile, email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
    if (existingUser) {
      return res.status(409).json({ message: 'A user with this email already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      name: name?.trim() || '',
      mobile: mobile?.trim() || '',
      email: email.toLowerCase().trim(),
      password: hashedPassword,
    });

    await newUser.save();
    const token = signToken(newUser._id);

    return res.status(201).json({ token, email: newUser.email, userId: newUser._id, name: newUser.name, mobile: newUser.mobile });
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({ message: 'Server error while creating account.' });
  }
};
