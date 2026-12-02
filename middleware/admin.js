// Very simple admin protection using a secret header
module.exports = function admin(req, res, next) {
  if (!process.env.ADMIN_KEY || req.headers['x-admin-key'] !== process.env.ADMIN_KEY) {
    return res.status(401).json({ message: 'Not authorised' });
  }
  next();
};
