const router = require('express').Router();
const passport = require('passport');
const { requireAuth, generateToken, setTokenCookie } = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimiter');
const { sendEmail } = require('../config/email');
const { welcomeEmail } = require('../utils/emailTemplates');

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
 * Handle Google OAuth callback
 */
router.get(
  '/google/callback',
  passport.authenticate('google', {
    session: false,
    failureRedirect: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/login?error=auth_failed`,
  }),
  async (req, res) => {
    try {
      const token = generateToken(req.user._id);
      setTokenCookie(res, token);

      // Send welcome email for new users (created in last 10 seconds)
      const isNewUser = Date.now() - new Date(req.user.createdAt).getTime() < 10000;
      if (isNewUser && req.user.email) {
        const email = welcomeEmail(req.user.name);
        sendEmail({ to: req.user.email, ...email }); // fire and forget
      }

      // Redirect to frontend with success, passing token via URL to bypass Safari cross-origin cookie drops
      const redirectUrl = isNewUser
        ? `${process.env.FRONTEND_URL || 'http://localhost:5173'}/welcome?token=${token}`
        : `${process.env.FRONTEND_URL || 'http://localhost:5173'}/dashboard?token=${token}`;

      res.redirect(redirectUrl);
    } catch (error) {
      console.error('Auth callback error:', error);
      res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:5173'}/login?error=server_error`);
    }
  }
);

/**
 * GET /api/auth/me
 * Get current authenticated user
 */
router.get('/me', requireAuth, (req, res) => {
  res.json({
    success: true,
    data: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      photo: req.user.photo,
      phone: req.user.phone,
      city: req.user.city,
      role: req.user.role,
      createdAt: req.user.createdAt,
    },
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
