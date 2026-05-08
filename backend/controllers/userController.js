const User = require("../models/User");

// admin: get all users
const getAllUsers = async (req, res) => {
  try {
    // dont send passwords
    const users = await User.find().select("-password");
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: "Error fetching users" });
  }
};

module.exports = { getAllUsers };
