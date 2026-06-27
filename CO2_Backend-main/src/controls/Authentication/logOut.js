

const jwt = require('jsonwebtoken');
const client = require('../../config/redis');
const crypto = require('crypto');

const logOut = async (req, res) => {
  try {
    const { token } = req.cookies;

    // 1. Check if token exists
    if (!token) {
      return res.status(400).json({ error: 'No token found' });
    }

    // 2. Decode token (do NOT verify here, just decode to get expiry)
    const payload = jwt.decode(token);
    if (!payload || !payload.exp) {
      return res.status(400).json({ error: 'Invalid token' });
    }

    // 3. Calculate expiry duration
    const expiry = payload.exp - Math.floor(Date.now() / 1000); // in seconds
    if (expiry <= 0) {
      return res.status(400).json({ error: 'Token already expired' });
    }

    // 4. Store token hash in Redis (for privacy & key efficiency)
    const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
    await client.setEx(`bl:${tokenHash}`, expiry, 'revoked');

    // 5. Clear the cookie
    res.clearCookie('token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
    });

    return res.status(200).json({ message: 'Logged out successfully' });

  } catch (err) {
    console.error('Logout error:', err.message);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

module.exports = logOut;



