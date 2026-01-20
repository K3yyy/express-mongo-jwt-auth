import { Request, Response, NextFunction } from 'express';
import createHttpError from 'http-errors';
import { verifyAccessToken } from '../utils/jwt';   // ← changed
import { User } from '../models/user.model';

export const protect = async (req: Request, _res: Response, next: NextFunction) => {
    try {
        let token: string | undefined;

        if (req.headers.authorization?.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) throw createHttpError(401, 'Not authorized - no token');

        const decoded = verifyAccessToken(token);          // ← changed
        const user = await User.findById(decoded.sub);

        if (!user) throw createHttpError(401, 'User not found');

        req.user = user;
        req.token = token;

        next();
    } catch (err: any) {
        if (err.name === 'TokenExpiredError') {
            err = createHttpError(401, 'Token has expired');
        } else if (err.name === 'JsonWebTokenError') {
            err = createHttpError(401, 'Invalid token');
        }
        next(err);
    }
};