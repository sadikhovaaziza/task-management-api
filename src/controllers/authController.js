const User = require("../models/User");
const jwt = require("jsonwebtoken");


// Register a new user
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;


    // Validate registration data
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please fill in all fields",
      });
    }


    // Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }


    // Create user
    const user = new User({
      name,
      email,
      password,
    });


    await user.save();


    // Generate JWT token
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );


    return res.status(201).json({
      message: "User registered successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });


  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};




// Login user
exports.login = async (req, res) => {
  try {

    const { email, password } = req.body;


    // BUG FIX:
    // Validate login data before database query
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }



    // Find user
    const user = await User.findOne({ email });


    if (!user) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }



    // Check password
    const isMatch = await user.comparePassword(password);


    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }



    // Generate JWT token
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );



    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });



  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};