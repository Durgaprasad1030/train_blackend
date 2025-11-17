// controllers/profileController.js
import User from '../models/User.js';

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).lean();
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
  
    const { password, ...profileData } = user;
    res.status(200).json(profileData);
  } catch (err) {
    console.error('Get profile error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { name, phone } = req.body;
  
    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      {
        $set: {
          name: name || req.user.name,
          phone: phone || req.user.phone,
        },
      },
      { new: true, lean: true }
    );
  
    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }
  
    const { password, ...userWithoutPassword } = updatedUser;
    res.status(200).json(userWithoutPassword);
  } catch (err) {
    console.error('Update profile error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};
