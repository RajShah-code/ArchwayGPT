import passport from "passport";
import LocalStrategy from "passport-local";
import JwtStrategy from "passport-jwt";
import User from "../Models/user.js";
import jwt from "jsonwebtoken";

const ExtractJwt = JwtStrategy.ExtractJwt;

const localStrategy = new LocalStrategy.Strategy(
    {
        usernameField: "username",
        passwordField: "password"
    },
    async (username, password, done) => {
        try {
            const user = await User.findOne({ username });
            if (!user) {
                return done(null, false, { message: "User not found" });
            }

            const isPasswordValid = await user.comparePassword(password);
            if (!isPasswordValid) {
                return done(null, false, { message: "Invalid password" });
            }

            return done(null, user);
        } catch (err) {
            return done(err);
        }
    }
);

const jwtStrategy = new JwtStrategy.Strategy(
    {
        jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
        secretOrKey: process.env.JWT_SECRET || "your-secret-key"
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

passport.use("local", localStrategy);
passport.use("jwt", jwtStrategy);

export const generateToken = (userId) => {
    return jwt.sign(
        { id: userId },
        process.env.JWT_SECRET || "your-secret-key",
        { expiresIn: "7d" }
    );
};
