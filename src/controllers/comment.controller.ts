import {Request, Response} from 'express';
import CommentService from '../services/comment.service.js';

export const addCommentToPost = async (req: Request, res: Response) => {
    const user = req.user!;
    const post_id = parseInt(req.params.post_id);
    const {content} = req.body;
    if (!content) {
        return res.status(400).json({message: 'Content is required'});
    }
    try {
        const newComment = await CommentService.addNewComment({
            post_id,
            user_id: user.user_id,
            content,
            parent_id: null,
        });
        return res.status(201).json({comment: newComment});
    } catch (error: any) {
        return res.status(400).json({message: error.message});
    }
}

export const addCommentToComment = async (req: Request, res: Response) => {
    const user = req.user!;
    const parent_id = parseInt(req.params.comment_id);
    const {content} = req.body;
    if (!content) {
        return res.status(400).json({message: 'Content is required'});
    }
    try {
        const newComment = await CommentService.addNewComment({
            post_id: 0,
            user_id: user.user_id,
            content,
            parent_id,
        });
        return res.status(201).json({comment: newComment});
    } catch (error: any) {
        return res.status(400).json({message: error.message});
    }

}

export const getCommentsByPostId = async (req: Request, res: Response) => {
    const post_id = parseInt(req.params.post_id);
    try {
        const comments = await CommentService.getCommentsByPostId(post_id);
        return res.status(200).json({comments});
    } catch (error: any) {
        return res.status(400).json({message: error.message});
    }
}


export const deleteComment = async (req: Request, res: Response) => {
    const user = req.user!;
    const comment_id = parseInt(req.params.comment_id);
    try {
        const comment = await CommentService.getCommentsByParrentId(comment_id);
        if (comment.length === 0) {
            return res.status(404).json({message: 'Comment not found'});
        }
        if (comment[0].user_id !== user.user_id) {
            return res.status(403).json({message: 'You are not authorized to delete this comment'});
        }
        await CommentService.deleteComment(comment_id);
        return res.status(204).send();
    } catch (error: any) {
        return res.status(400).json({message: error.message});
    }
}

export const updateComment = async (req: Request, res: Response) => {
    const user = req.user!;
    const comment_id = parseInt(req.params.comment_id);
    const {content} = req.body;
    if (!content) {
        return res.status(400).json({message: 'Content is required'});
    }
    try {
        const comment = await CommentService.getCommentsByParrentId(comment_id);
        if (comment.length === 0) {
            return res.status(404).json({message: 'Comment not found'});
        }
        if (comment[0].user_id !== user.user_id) {
            return res.status(403).json({message: 'You are not authorized to update this comment'});
        }
        const updatedComment = await CommentService.updateComment(comment_id, content);
        return res.status(200).json({comment: updatedComment});
    } catch (error: any) {
        return res.status(400).json({message: error.message});
    }
}