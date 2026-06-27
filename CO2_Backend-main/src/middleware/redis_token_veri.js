const jwt = require('jsonwebtoken');
const client = require('../config/redis');
const User = require('../models/user_schema');
const crypto = require('crypto');

const redis_token_veri = async (req, res, next) => {
  try {
    const { token } = req.cookies;

    // 1. Check if token exists
    if (!token) {
      //console.log(req.cookies)
      // console.log("Token missing")
      return res.status(401).json({ error: "Token missing" });
    }

    // 2. Verify the token
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const { uid } = payload;

    if (!uid) {
      //console.log("Invalid token payload")
      return res.status(401).json({ error: "Invalid token payload" });
    }
 
    // 3. Find user by uid
    const user = await User.findOne({ uid });
    if (!user) { 
      //console.log("User not found")
      return res.status(404).json({ error: "User not found" });
    }

    // 4. Check if token is revoked in Redis
    const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
    const isBlocked = await client.get(`bl:${tokenHash}`);
    if (isBlocked) {
      //console.log("Token has been revoked")
      return res.status(403).json({ error: "Token has been revoked" });
    }

    req.user = user; // Attach user to request for downstream use
    next();

  } catch (err) {
    
    console.log("Auth error:", err.message);
    res.status(401).json({ error: "Unauthorized" });
  }
};

module.exports = redis_token_veri;
