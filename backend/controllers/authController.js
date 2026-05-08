const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// signup controller
const signup = async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    // check if user already exists
    const existingUser = await User.findOne({ email: email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create new user
    const newUser = new User({
      name: name,
      email: email,
      password: hashedPassword,
      role: role || "user"
    });

    await newUser.save();
    res.status(201).json({ message: "Signup successful" });

  } catch (err) {
    console.log("Signup error:", err);
    res.status(500).json({ message: "Server error during signup" });
  }
};

// login controller
const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // find user by email
    const user = await User.findOne({ email: email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    // compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Wrong password" });
    }

    // create jwt token
    const token = jwt.sign(
      { id: user._id, role: user.role, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login successful",
      token: token,
      role: user.role,
      name: user.name
    });

  } catch (err) {
    console.log("Login error:", err);
    res.status(500).json({ message: "Server error during login" });
  }
};

module.exports = { signup, login };
