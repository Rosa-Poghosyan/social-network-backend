import PostService from '../services/post.service.js';
import {Request, Response} from 'express';

export const createPost = async (req: Request, res: Response) => {
    const {user, content, visibility} = req.body;
    if(!content) {
        return res.status(400).json({message: 'Content is required'});
    }
    const newPost = await PostService.createPost({user_id: user.user_id, content, visibility});
    const post = await PostService.getPostById(newPost.post_id);
    return res.status(201).json({post: post});
}

export const getUserPosts = async (req: Request, res: Response) => {
    const user = req.user!;
    const posts = await PostService.getPostsByUserId(user.user_id);
    return res.status(200).json({posts});
}

export const getPostById = async (req: Request, res: Response) => {
    const post_id = parseInt(req.params.post_id);
    if (isNaN(post_id)) {
        return res.status(400).json({message: 'Invalid post ID'});
    }
    try {
        const post = await PostService.getPostById(post_id);
        return res.status(200).json({post});
    } catch (error: any) {
        return res.status(404).json({message: error.message});
    }
}

export const deletePost = async (req: Request, res: Response) => {
    const user = req.user!;
    const post_id = parseInt(req.params.post_id);
    if (isNaN(post_id)) {
        return res.status(400).json({message: 'Invalid post ID'});
    }
    try {
        const post = await PostService.getPostById(post_id, {includeSensitive: true});
        if (post.user_id !== user.user_id) {
            return res.status(403).json({message: 'You are not authorized to delete this post'});
        }
        await PostService.deletePost(post_id);
        return res.status(204).send();
    } catch (error: any) {
        return res.status(404).json({message: error.message});
    }
}

export const updatePost = async (req: Request, res: Response) => {
    const user = req.user!;
    const post_id = parseInt(req.params.post_id);
    if (isNaN(post_id)) {
        return res.status(400).json({message: 'Invalid post ID'});
    }
    try {
        const post = await PostService.getPostById(post_id, {includeSensitive: true});
        if (post.user_id !== user.user_id) {
            return res.status(403).json({message: 'You are not authorized to update this post'});
        }
        const updates = req.body;
        const updatedPost = await PostService.updatePost(post_id, updates);
        return res.status(200).json({post: updatedPost});
    } catch (error: any) {
        return res.status(404).json({message: error.message});
    }
}

export const uploadPostMedia = async (req: Request, res: Response) => {
    const user = req.user!;
    const post_id = parseInt(req.params.post_id);
    if (isNaN(post_id)) {
        return res.status(400).json({message: 'Invalid post ID'});
    }
    if (!req.file) {
        return res.status(400).json({message: 'No file uploaded'});
    }
    try {
        const post = await PostService.getPostById(post_id, {includeSensitive: true});
        if (post.user_id !== user.user_id) {
            return res.status(403).json({message: 'You are not authorized to upload media to this post'});
        }
        const media_url = '/' + req.file.path.replace(/\\/g, '/');
        await PostService.uploadMedia(post_id, media_url);
        return res.status(200).json({message: 'Media uploaded successfully', media_url});
    } catch (error: any) {
        return res.status(404).json({message: error.message});
    }
}

