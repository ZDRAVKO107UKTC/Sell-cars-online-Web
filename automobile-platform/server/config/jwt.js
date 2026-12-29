const DEV_SECRET = 'dev-only-secret-do-not-use-in-production';

// A fallback secret in public source would let anyone forge admin tokens, so production must provide one.
if (!process.env.JWT_SECRET && process.env.NODE_ENV === 'production') {
  throw new Error('JWT_SECRET must be set in production.');
}

module.exports = {
  jwtSecret: process.env.JWT_SECRET || DEV_SECRET,
};
