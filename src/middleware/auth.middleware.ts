import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import  AppError from '../utils/error.utils.js';
import {IRefreshToken} from "../types/refresh.token.types.js";
import {verifyAccessToken} from "../utils/index.js";

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return next(new AppError('No Authorization token provided', 401));
    try {
        req.user = verifyAccessToken(token);
        next();
    } catch (error: any) {
        return next(new AppError('Invalid or expired access token', 401));
    }
};