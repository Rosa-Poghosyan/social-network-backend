import {ICommentCreate} from "../types/comment.types.js";
import {Comment} from "../models/index.js";
import {v4 as uuid} from 'uuid';

class CommentsService {
    addNewComment = async(commentData: ICommentCreate) => {
        return Comment.create({
            uuid: uuid(),
            post_id: commentData.post_id,
            user_id: commentData.user_id,
            content: commentData.content,
            parent_id: commentData.parent_id || null,
        });
    }

    getCommentsByPostId = async(post_id: number) => {
        return Comment.findAll({where: {post_id}, order: [['created_at', 'DESC']]});
    }

    deleteComment = async(comment_id: number) => {
        const comment = await Comment.findByPk(comment_id);
        if (!comment) throw new Error('Comment not found');
        await comment.destroy();
        return;
    }

    updateComment = async(comment_id: number, content: string) => {
        const comment = await Comment.findByPk(comment_id);
        if (!comment) throw new Error('Comment not found');
        comment.content = content;
        await comment.save();
        return comment;
    }

    getCommentsByParrentId = async(parent_id: number) => {
        return Comment.findAll({where: {parent_id}, order: [['created_at', 'DESC']]});
    }
}

export default new CommentsService();


