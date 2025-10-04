import {Request, Response} from 'express';
import LikesService from '../services/like.service.js';

export const addLike = async (req:Request, res: Response) => {
    const user = req.user!;
    const {post_id} = req.body;
    if (!post_id) {
        return res.status(400).json({message: 'post_id is required'});
    }
    try {
        const newLike = await LikesService.addLike({
            post_id,
            user_id: user.user_id,
        });
        return res.status(201).json({like: newLike});
    } catch (error: any) {
        return res.status(400).json({message: error.message});
    }
}

export const removeLike = async (req:Request, res: Response) => {
    const user = req.user!;
    const {post_id} = req.body;
    if (!post_id) {
        return res.status(400).json({message: 'post_id is required'});
    }
    try {
        await LikesService.removeLike({
            post_id,
            user_id: user.user_id,
        });
        return res.status(204).send();
    } catch (error: any) {
        return res.status(400).json({message: error.message});
    }
}

export const getLikesByPostId = async (req:Request, res: Response) => {
    const post_id = parseInt(req.params.post_id);
    if (isNaN(post_id)) {
        return res.status(400).json({message: 'Invalid post ID'});
    }
    try {
        const likes = await LikesService.getLikesByPostId(post_id);
        return res.status(200).json({likes});
    } catch (error: any) {
        return res.status(400).json({message: error.message});
    }
}

export const getLikesByUserId = async (req:Request, res: Response) => {
    const user_id = parseInt(req.params.user_id);
    if (isNaN(user_id)) {
        return res.status(400).json({message: 'Invalid user ID'});
    }
    try {
        const likes = await LikesService.getLikesByUserId(user_id);
        return res.status(200).json({likes});
    } catch (error: any) {
        return res.status(400).json({message: error.message});
    }
}