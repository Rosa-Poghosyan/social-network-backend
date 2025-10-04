import {User} from '../models/index.js';
import {v4 as uuid} from 'uuid';
import type {NewUserAttributes} from '../types/user.types.js';
import AppError from "../utils/error.utils.js";
import {hashPassword} from "../utils/index.js";
import {Op} from "sequelize";

export const createUser = async (data: NewUserAttributes) => {
    const {username, email, password, first_name, last_name, bio, avatar_url, cover_url, is_private} = data;
    const password_hash = await hashPassword(password);

    try {
        return await User.create({
            uuid: uuid(),
            username,
            email,
            password: password_hash,
            first_name,
            last_name,
            bio,
            avatar_url,
            cover_url,
            is_private: is_private ?? false,
        });
    } catch (error: any) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            throw new AppError('Username or email already exists', 400);
        }
        if (error.name === 'SequelizeValidationError') {
            throw new AppError('Invalid input data', 400);
        }
        throw new AppError(`Failed to create user: ${error.message}`, 500);
    }
};

export const getUserByUuid = async (uuid: string) => {
    const user = await User.findOne({where: {uuid}});
    if (!user) throw new AppError('User not found', 404);
    return user;
};

export const getUserById = async (user_id: number, options?: { includeSensitive?: boolean }) => {
    const attributes = options?.includeSensitive ? undefined : {exclude: ['password', 'user_id']};
    const user = await User.findByPk(user_id, {attributes});
    if (!user) throw new AppError('User not found', 404);
    return user;
}

export const updateUserProfile = async (user_id: number, updates: Partial<NewUserAttributes>) => {
    const user = await getUserById(user_id, {includeSensitive: true});
    const updatableFields: (keyof NewUserAttributes)[] = ['username', 'email', 'first_name', 'last_name', 'bio'];
    Object.entries(updates).forEach(([key, value]) => {
        if (updatableFields.includes(key as keyof NewUserAttributes) && value !== undefined) {
            (user as any)[key] = value;
        }
    });
    //TODO add validations for already exiting unique fields (username, email)
    await user.save();
    return getUserById(user_id, {includeSensitive: false});
}

export const updateUserPrivacy = async (user_id: number, is_private: boolean) => {
    await User.update({is_private}, {where: {user_id}});
    return getUserById(user_id);
}

export const uploadAvatar = async (user_id: number, file: Express.Multer.File) => {
    const user = await getUserById(user_id);
    if (!user) throw new AppError('User not found', 404);
    user.avatar_url = '/' + file.path.replace(/\\/g, '/');
    await User.update({avatar_url: user.avatar_url}, {where: {user_id}});
    return user;
}

export const uploadCoverPhoto = async (user_id: number, file: Express.Multer.File) => {
    const user = await getUserById(user_id);
    if (!user) throw new AppError('User not found', 404);
    const coverPhotoUrl = '/' + file.path.replace(/\\/g, '/');
    await User.update({cover_url: coverPhotoUrl}, {where: {user_id}});
    return user;
}


export const searchUsers = async (query: string) => {
    return User.findAll({
        where: {
            [Op.or]: [
                { first_name: { [Op.like]: `%${query}%` } },
                { last_name: { [Op.like]: `%${query}%` } },
            ]
        },
        attributes: ['uuid', 'first_name', 'last_name', 'username', 'avatar_url'],
        limit: 20
    });
};
