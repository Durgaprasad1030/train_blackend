// controllers/authController.js
import User from '../models/User.js';

export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
  
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }
  
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const newUser = new User({
      name,
      email,
      password, // (you could hash later)
      phone: '',
      isAdmin: false,
    });
  
    await newUser.save();
  
    const mockToken = `user-id-${newUser._id.toString()}`;
  
    res.status(201).json({ 
      message: 'User created',
      token: mockToken,
      user: { id: newUser._id.toString(), name: newUser.name, email: newUser.email, isAdmin: newUser.isAdmin }
    });
  } catch (err) {
    console.error('Signup error:', err.message);
    res.status(500).json({ message: 'Server error during signup' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
  
    const user = await User.findOne({ email, password }); // (plain)
  
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
  
    const mockToken = `${user.isAdmin ? 'admin' : 'user'}-id-${user._id.toString()}`;
  
    res.status(200).json({
      message: 'Login successful',
      token: mockToken,
      user: { id: user._id.toString(), name: user.name, email: user.email, isAdmin: user.isAdmin }
    });
  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ message: 'Server error during login' });
  }
};
