const authorize = (req, res, next) => {
  if (req.query.user === 'admin') {
    next();
  } else {
    res.status(403).send('Access Denied');
  }
};

module.exports = authorize;