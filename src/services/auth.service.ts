import { User } from '../models/user.model';
import {
    generateAccessToken,
    generateRefreshToken,
    verifyRefreshToken,     // ← changed
} from '../utils/jwt';
import createHttpError from 'http-errors';

export class AuthService {
    static async register(email: string, password: string, fullName?: string) {
        const existing = await User.findOne({ email });
        if (existing) throw createHttpError(409, 'Email already in use');

        const user = await User.create({ email, password, fullName });

        const accessToken = generateAccessToken(user._id.toString());
        const refreshToken = generateRefreshToken(user._id.toString());

        return { user, accessToken, refreshToken };
    }

    static async login(email: string, password: string) {
        const user = await User.findOne({ email }).select('+password');
        if (!user) throw createHttpError(401, 'Invalid credentials');

        const isMatch = await user.comparePassword(password);
        if (!isMatch) throw createHttpError(401, 'Invalid credentials');

        const accessToken = generateAccessToken(user._id.toString());
        const refreshToken = generateRefreshToken(user._id.toString());

        return { user, accessToken, refreshToken };
    }

    static async refreshToken(oldRefreshToken: string) {
        const payload = verifyRefreshToken(oldRefreshToken);   // ← use refresh verifier
        const user = await User.findById(payload.sub);
        if (!user) throw createHttpError(401, 'User not found or token invalid');

        const accessToken = generateAccessToken(user._id.toString());
        const refreshToken = generateRefreshToken(user._id.toString()); // rotation

        return { accessToken, refreshToken };
    }
}