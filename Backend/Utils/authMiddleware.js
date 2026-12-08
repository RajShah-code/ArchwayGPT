import passport from "passport";

// Verifies the Bearer token and attaches the user document to req.user.
// Responds with a JSON 401 instead of passport's plain-text default.
export const authenticateJWT = (req, res, next) => {
    passport.authenticate("jwt", { session: false }, (err, user) => {
        if (err) {
            return next(err);
        }
        if (!user) {
            return res.status(401).json({ error: "Your session has expired. Log in again." });
        }
        req.user = user;
        return next();
    })(req, res, next);
};
