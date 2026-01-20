
import jwt from 'jsonwebtoken';
import type { SignOptions } from 'jsonwebtoken'; // ← optional but nice

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET;
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;

if (!ACCESS_SECRET) throw new Error('JWT_ACCESS_SECRET is not defined in .env');
if (!REFRESH_SECRET) throw new Error('JWT_REFRESH_SECRET is not defined in .env');

export const generateAccessToken = (userId: string) =>
    jwt.sign(
        { sub: userId },
        ACCESS_SECRET,
        {
            expiresIn: (process.env.JWT_EXPIRES_IN || '30d') as SignOptions['expiresIn'],
        }
    );

export const generateRefreshToken = (userId: string) =>
    jwt.sign(
        { sub: userId },
        REFRESH_SECRET,
        {
            expiresIn: (process.env.JWT_REFRESH_EXPIRES_IN || '90d') as SignOptions['expiresIn'],
        }
    );

export const verifyAccessToken = (token: string) =>
    jwt.verify(token, ACCESS_SECRET) as { sub: string };

export const verifyRefreshToken = (token: string) =>
    jwt.verify(token, REFRESH_SECRET) as { sub: string };