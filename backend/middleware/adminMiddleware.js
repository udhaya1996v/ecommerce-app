const admin = (req, res, next) => {
      console.log("Logged-in user:", req.user);
    if (req.user && req.user.role === "admin") {
        next();
    } else {
        res.status(403).json({
            message: "Access denied. Admin only."
        });
    }
};

module.exports = admin;