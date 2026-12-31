// 1. Top par User model import karna zaruri hai
const User = require('../models/User'); // Path verify kar lena (e.g. ../models/userModel ya ../models/User)

// 2. Delete User Profile Handler
const deleteUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      await User.deleteOne({ _id: req.user._id });
      res.status(200).json({ message: 'User deleted successfully' });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// 3. Object ke andar export karna zaruri hai
module.exports = {
  // Baaki controllers (e.g., registerUser, loginUser, etc.)
  deleteUserProfile,
};