import passport from "passport";

export const authenticateJWT = passport.authenticate("jwt", { session: false });

export const requireAuth = (req, res, next) => {
    if (req.isAuthenticated && req.isAuthenticated()) {
        return next();
    }
    return res.status(401).json({ error: "Unauthorized" });
};
