module.exports.isLoggedIn = (req, res, next) => {
    if (req.isAuthenticated()) {
      return next();
    }
    // If not logged in, redirect or send a message
    res.status(401).render("login", { message: "You must be logged in to access this page." });
    // Or use res.redirect('/login'); if preferred
  };
module.exports.authorizedRoles = (...roles) => {
    return (req, res, next) => {
      if (!req.user || !roles.includes(req.user.role)) {
        return res.status(403).json({
          success: false,
          message: 'You do not have permission to view this route',
        });
      }
      next();
    };
  };
  