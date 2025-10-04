import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import {ITokenPayload} from "../types/user.types.js";

export const generateAccessToken = (payload: ITokenPayload) => {
    return jwt.sign(payload, env.ACCESS_TOKEN_SECRET, { expiresIn: '15m' });
};

export const generateRefreshToken = (payload: ITokenPayload) => {
    return jwt.sign(payload, env.REFRESH_TOKEN_SECRET, { expiresIn: '7d' });
}

export const verifyAccessToken = (token: string) => {
    try {
        return jwt.verify(token, env.ACCESS_TOKEN_SECRET) as ITokenPayload;
    } catch (error) {
        throw new Error('Invalid access token');
    }
}

export const verifyRefreshToken = (token: string) => {
    try {
        return jwt.verify(token, env.REFRESH_TOKEN_SECRET) as ITokenPayload;
    } catch (error) {
        throw new Error('Invalid refresh token');
    }
}