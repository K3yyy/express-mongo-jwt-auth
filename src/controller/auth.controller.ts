import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import { z } from 'zod';
import createHttpError from 'http-errors';
import { AuthService } from '../services/auth.service';

const registerSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8),
    fullName: z.string().optional(),
});

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8),
});

export const register = asyncHandler(async (req: Request, res: Response) => {
    const { email, password, fullName } = registerSchema.parse(req.body);

    const { user, accessToken, refreshToken } = await AuthService.register(
        email,
        password,
        fullName
    );

    res.status(201).json({
        status: 'success',
        data: {
            user: {
                id: user._id,
                email: user.email,
                fullName: user.fullName,
            },
            accessToken,
            refreshToken,
        },
    });
});

export const login = asyncHandler(async (req: Request, res: Response) => {
    const { email, password } = loginSchema.parse(req.body);

    const { user, accessToken, refreshToken } = await AuthService.login(email, password);

    res.status(200).json({
        status: 'success',
        data: {
            user: {
                id: user._id,
                email: user.email,
                fullName: user.fullName,
            },
            accessToken,
            refreshToken,
        },
    });
});

export const refresh = asyncHandler(async (req: Request, res: Response) => {
    const { refreshToken } = req.body;
    if (!refreshToken) throw createHttpError(400, 'Refresh token required');

    const tokens = await AuthService.refreshToken(refreshToken);

    res.status(200).json({
        status: 'success',
        data: tokens,
    });
});

export const me = asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) throw createHttpError(500, 'User not attached');

    res.status(200).json({
        status: 'success',
        data: {
            id: req.user._id,
            email: req.user.email,
            fullName: req.user.fullName,
            isEmailVerified: req.user.isEmailVerified,
        },
    });
});