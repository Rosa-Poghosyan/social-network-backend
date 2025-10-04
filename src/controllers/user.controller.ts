import {Request, Response} from 'express';
import {NewUserAttributes} from '../types/user.types.js';
import * as userService from '../services/user.service.js';
import {comparePassword, hashPassword} from "../utils/index.js";


export const createUser = async (req: Request, res: Response) => {
    try {
        const data: NewUserAttributes = req.body;
        if (!data.username || !data.email || !data.password) {
            return res.status(400).json({message: 'Username, email, and password are required'});
        }
        const user = await userService.createUser(data);
        const {user_id, password, ...userResponse} = user.get({plain: true});
        res.status(201).json(userResponse);
    } catch (error: any) {
        res.status(400).json({message: error.message});
    }
};

export const getUserProfile = async (req: Request, res: Response) => {
    const user_id = req.user!.user_id;
    const user = await userService.getUserById(user_id);
    res.json({user});
};

export const updatePassword = async (req: Request, res: Response) => {
    const user_id = req.user!.user_id;
    const user = await userService.getUserById(user_id, {includeSensitive: true});
    if(!await comparePassword(req.body.currentPassword, user.password)) {
        return res.status(400).json({message: 'Current password is incorrect'});
    }
    user.password = await hashPassword(req.body.newPassword);
    await user.save();
    res.json({message: 'Password updated successfully'});
};

export const updateUserProfile = async (req: Request, res: Response) => {
    const user_id = req.user!.user_id;
    const updates = req.body;
    try {
        const updatedUser = await userService.updateUserProfile(user_id, updates);
        res.json({user: updatedUser});
    } catch (error: any) {
        res.status(400).json({message: error.message});
    }
}

export const uploadAvatar = async (req: Request, res: Response) => {
    const user_id = req.user!.user_id;
    if (!req.file) {
        return res.status(400).json({message: 'No file uploaded'});
    }
    try {
        const updatedUser = await userService.uploadAvatar(user_id, req.file);
        res.json({user: updatedUser});
    } catch (error: any) {
        res.status(400).json({message: error.message});
    }
}

export const uploadCoverPhoto = async (req: Request, res: Response) => {
    const user_id = req.user!.user_id;
    if (!req.file) {
        return res.status(400).json({message: 'No file uploaded'});
    }
    try {
        const updatedUser = await userService.uploadCoverPhoto(user_id, req.file);
        res.json({user: updatedUser});
    } catch (error: any) {
        res.status(400).json({message: error.message});
    }
}

export const updatePrivacySettings = async (req: Request, res: Response) => {
    const user_id = req.user!.user_id;
    const {is_private} = req.body;
    if (typeof is_private !== 'boolean') {
        return res.status(400).json({message: 'is_private must be a boolean'});
    }
    try {
        const updatedUser = await userService.updateUserPrivacy(user_id, is_private);
        res.json({user: updatedUser});
    } catch (error: any) {
        res.status(400).json({message: error.message});
    }
}

export const searchUsers = async (req: Request, res: Response) => {
    const query = req.query.q as string;
    if (!query) {
        return res.status(400).json({message: 'Query parameter q is required'});
    }
    try {
        const users = await userService.searchUsers(query);
        res.json({users});
    } catch (error: any) {
        res.status(400).json({message: error.message});
    }
}