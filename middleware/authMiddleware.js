// middleware/authMiddleware.js
import User from '../models/User.js';

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
  
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Authorization header missing or invalid' });
    }

    const token = authHeader.split(' ')[1];

    if (!token.startsWith('user-id-') && !token.startsWith('admin-id-')) {
      return res.status(401).json({ message: 'Invalid token format' });
    }

    const userId = token.split('-')[2]; // token = user-id-<id> OR admin-id-<id>

    const user = await User.findById(userId);
    if (!user) {
      return res.status(401).json({ message: 'User not found for token' });
    }

    req.user = user;
    next();
  } catch (err) {
    console.error('Auth error:', err.message);
    res.status(500).json({ message: 'Auth error' });
  }
};

const adminMiddleware = (req, res, next) => {
  if (!req.user || !req.user.isAdmin) {
    return res.status(403).json({ message: 'Forbidden: Admin access required' });
  }
  next();
};

export default authMiddleware;
export { adminMiddleware };
