import User from '../models/user.model.js';
import {comparePassword, generateAccessToken, generateRefreshToken} from '../utils/index.js';
import refreshTokenModel from '../models/refresh.token.model.js';
import AppError  from '../utils/error.utils.js';
import type {NewUserAttributes} from "../types/user.types.js";
import {createUser} from "./user.service.js";

export const login = async (username: string, password: string) => {
    const user = await User.findOne({ where: { username } });
    if (!user || !(await comparePassword(password, user.password))) {
        throw new AppError('Invalid credentials', 401);
    }
    const payload = { user_id: user.user_id, uuid: user.uuid, username: user.username };
    const accessToken =  generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);
    await storeRefreshToken(refreshToken, user.user_id);
    return { accessToken, refreshToken  };
};

export const signup = async (userData: NewUserAttributes) => {
    try {
        const user = await createUser(userData);
        const { user_id, password, ...safeUser } = user.get({ plain: true });
        return safeUser;
    } catch (error: any) {
        if (error instanceof AppError) {
            throw error;
        }
        throw new AppError(`Signup failed: ${error.message}`, 500);
    }
};

export const storeRefreshToken = async (token: string, userId: number,
                                        expiresAt: Date = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)) => {
   try {
       await refreshTokenModel.create({
           token,
           user_id: userId,
           expires_at: expiresAt,
           revoked: false
       });
   } catch (error: any) {
       throw new AppError(`Failed to store refresh token: ${error.message}`, 500);
   }
}

export const isRefreshTokenValid = async (token: string): Promise<boolean> => {
    const storedToken = await refreshTokenModel.findOne({ where: { token, revoked: false } });
    if (!storedToken) return false;
    return new Date() < storedToken.toJSON().expires_at;

}

export const removeRefreshToken = async (token: string) => {
    try {
        await refreshTokenModel.update({revoked: true}, {where: {token}});
    } catch (error: any) {
        throw new AppError(`Failed to remove refresh token: ${error.message}`, 500);
    }
}
