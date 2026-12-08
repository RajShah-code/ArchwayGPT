import passport from "passport";
import JwtStrategy from "passport-jwt";
import User from "../Models/user.js";
import jwt from "jsonwebtoken";

const ExtractJwt = JwtStrategy.ExtractJwt;

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not set.");
}

const JWT_ALGORITHM = "HS256";

const jwtStrategy = new JwtStrategy.Strategy(
    {
        jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
        secretOrKey: JWT_SECRET,
        algorithms: [JWT_ALGORITHM],
    },
    async (payload, done) => {
        try {
            const user = await User.findById(payload.id);
            if (user) {
                return done(null, user);
            }
            return done(null, false);
        } catch (err) {
            return done(err);
        }
    }
);

passport.use("jwt", jwtStrategy);

export const generateToken = (userId) => {
    return jwt.sign({ id: userId.toString() }, JWT_SECRET, {
        algorithm: JWT_ALGORITHM,
        expiresIn: "7d",
    });
};
