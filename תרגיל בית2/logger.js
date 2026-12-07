const logger = (req, res, next) => {
  const currentTime = new Date().toLocaleString('he-IL');
  console.log(`[${currentTime}] ${req.method} ${req.url}`);
  next();
};

module.exports = logger;