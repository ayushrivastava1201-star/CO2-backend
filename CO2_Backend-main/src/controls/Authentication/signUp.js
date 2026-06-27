const User = require('../../models/user_schema');
const validate = require('../../utils/validate');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const signUp = async (req, res) => {
  try {

    const { first_name,email, password } = req.body;
    //console.log(email,first_name,password);
    // Input validation
    validate(req.body);

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    // Get the last user to determine the next uid
    const lastUser = await User.findOne().sort({ uid: -1 });
    const nextUid = lastUser ? lastUser.uid + 1 : 1;
    req.body.uid = nextUid;
    const {uid} = req.body;

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);
    req.body.password = hashedPassword;

    // Create user
    const user = await User.create(req.body);
 
    // Generate JWT token
    const token = jwt.sign(
      { uid: user.uid, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: 60 * 60 } // 1 hour
    );

    // Set token in cookie
    res.cookie('token', token, {maxAge: 60 * 60 * 1000});

    res.status(201).json({ message: 'Signup successful', uid:uid, first_name:first_name, email:email });
  } catch (err) {
    console.error('Signup Error:', err.message);
    res.status(500).json({ error: 'signUp error',errMeg:err});
  }
};

module.exports = signUp;
