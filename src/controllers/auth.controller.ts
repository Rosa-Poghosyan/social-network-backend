import {NextFunction, Request, Response} from 'express';
import * as authService from '../services/auth.service.js';
import { httpStatus } from '../constants/httpStatus.js';
import {isRefreshTokenValid, removeRefreshToken, storeRefreshToken} from "../services/auth.service.js";
import {generateAccessToken, generateRefreshToken, verifyRefreshToken} from "../utils/index.js";

export const login = async (req: Request, res: Response) => {
    try {
        const { username, password } = req.body;
        const token = await authService.login(username, password);
        res.status(httpStatus.OK).json({ token });
    } catch (error:any) {
        res.status(httpStatus.UNAUTHORIZED).json({ message: error.message });
    }
};

export const signup = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = await authService.signup(req.body);
        res.status(httpStatus.CREATED).json({ user });
    } catch (error: any) {
        next(error);
    }
}


export const refreshToken = async (req: Request, res: Response) => {
    const { refreshToken } = req.body;
    const valid = await isRefreshTokenValid(refreshToken);
    if (!refreshToken || !valid) {
        return res.status(403).json({ error: 'Invalid or missing refresh token' });
    }

    try {
        const payload = verifyRefreshToken(refreshToken);
        const newAccessToken = generateAccessToken({ user_id: payload.user_id, uuid: payload.uuid, username: payload.username });
        const newRefreshToken = generateRefreshToken({ user_id: payload.user_id, uuid: payload.uuid, username: payload.username });

        await removeRefreshToken(refreshToken);
        await storeRefreshToken(newRefreshToken, payload.user_id, new Date(Date.now() + 7 * 24 * 60 * 60 * 1000));

        return res.json({ accessToken: newAccessToken, refreshToken: newRefreshToken });
    } catch (error) {
        return res.status(403).json({ error: 'Invalid refresh token' });
    }
};

export const logout = async (req: Request, res: Response) => {
    const { refreshToken } = req.body;
    if (refreshToken) {
        await removeRefreshToken(refreshToken);
    }
    return res.status(200).json({ message: 'Logged out' });
};