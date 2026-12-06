const crypto = require('crypto');
const router = require('express').Router();
const passport = require('passport');
const User = require('../models/User');
const { requireAuth, generateToken, setTokenCookie } = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimiter');
const { sendEmail } = require('../config/email');
const { welcomeEmail } = require('../utils/emailTemplates');

const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

const serializeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  photo: user.photo,
  phone: user.phone,
  city: user.city,
  role: user.role,
  wishlist: (user.wishlist || []).map((id) => id.toString()),
  createdAt: user.createdAt,
});

// Apply rate limiter to all auth routes
router.use(authLimiter);

/**
 * GET /api/auth/google
 * Initiate Google OAuth flow
 */
router.get(
  '/google',
  passport.authenticate('google', {
    scope: ['profile', 'email'],
    session: false,
  })
);

/**
 * GET /api/auth/google/callback
 * Handle Google OAuth callback using a short-lived single-use exchange code
 */
router.get(
  '/google/callback',
  passport.authenticate('google', {
    session: false,
    failureRedirect: `${FRONTEND_URL}/login?error=auth_failed`,
  }),
  async (req, res) => {
    try {
      const token = generateToken(req.user._id);
      setTokenCookie(res, token);

      // Generate a short-lived, single-use code instead of placing the JWT in the URL
      const exchangeCode = crypto.randomBytes(32).toString('hex');
      const authCodeHash = crypto.createHash('sha256').update(exchangeCode).digest('hex');

      await User.findByIdAndUpdate(req.user._id, {
        authCodeHash,
        authCodeExpires: new Date(Date.now() + 2 * 60 * 1000),
      });

      // Send welcome email for new users (created in last 10 seconds)
      const isNewUser = Date.now() - new Date(req.user.createdAt).getTime() < 10000;
      if (isNewUser && req.user.email) {
        const email = welcomeEmail(req.user.name);
        sendEmail({ to: req.user.email, ...email }); // fire and forget
      }

      const redirectPath = isNewUser ? '/welcome' : '/dashboard';
      res.redirect(`${FRONTEND_URL}${redirectPath}?code=${exchangeCode}`);
    } catch (error) {
      console.error('Auth callback error:', error);
      res.redirect(`${FRONTEND_URL}/login?error=server_error`);
    }
  }
);

/**
 * POST /api/auth/exchange
 * Exchange a short-lived single-use OAuth code for a session token + user profile
 */
router.post('/exchange', async (req, res, next) => {
  try {
    const { code } = req.body;
    if (!code || typeof code !== 'string') {
      return res.status(400).json({ success: false, message: 'Authorization code is required.' });
    }

    const authCodeHash = crypto.createHash('sha256').update(code).digest('hex');
    const user = await User.findOneAndUpdate(
      {
        authCodeHash,
        authCodeExpires: { $gt: new Date() },
      },
      {
        $unset: { authCodeHash: 1, authCodeExpires: 1 },
      },
      { new: true }
    ).select('-__v');

    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid or expired authorization code.' });
    }

    const token = generateToken(user._id);
    setTokenCookie(res, token);

    res.json({
      success: true,
      data: {
        token,
        user: serializeUser(user),
      },
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/auth/me
 * Get current authenticated user
 */
router.get('/me', requireAuth, (req, res) => {
  res.json({
    success: true,
    data: serializeUser(req.user),
  });
});

/**
 * POST /api/auth/logout  (also supports GET for compatibility)
 * Clear auth cookie
 */
const logoutHandler = (req, res) => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    path: '/',
  });
  res.json({ success: true, message: 'Logged out successfully.' });
};

router.get('/logout', logoutHandler);
router.post('/logout', logoutHandler);

module.exports = router;
