import {v4 as uuid} from 'uuid';
import {Post} from "../models/index.js";
import {IPostCreate} from "../types/post.types.js";
import AppError from "../utils/error.utils.js";

class PostService {
    createPost = async (postData: IPostCreate) => {
        return Post.create({
            uuid: uuid(),
            user_id: postData.user_id,
            content: postData.content,
            visibility: postData.visibility
        })
    }

    getPostById = async (post_id: number, options?: { includeSensitive?: boolean }) => {
        const attributes = options?.includeSensitive ? undefined : {exclude: ['user_id', 'post_id']};
        const post = await Post.findByPk(post_id, {attributes});
        if (!post) throw new AppError('Post not found', 404);
        return post;
    }

    getPostsByUserId = async (user_id: number, options?: { includeSensitive?: boolean }) => {
        const attributes = options?.includeSensitive ? undefined : {exclude: ['user_id', 'post_id']};
        return  Post.findAll({where: {user_id}, attributes, order: [['created_at', 'DESC']]});
    }

    deletePost = async (post_id: number) => {
        const post = await this.getPostById(post_id);
        await post.destroy();
        return;
    }

    updatePost = async (post_id: number, updates: Partial<IPostCreate>) => {
        const post = await this.getPostById(post_id);
        const updatableFields: (keyof IPostCreate)[] = ['content', 'visibility'];
        Object.entries(updates).forEach(([key, value]) => {
            if (updatableFields.includes(key as keyof IPostCreate) && value !== undefined) {
                (post as any)[key] = value;
            }
        });
        await post.save();
        return this.getPostById(post_id);
    }

    uploadMedia = async (post_id: number, media_url: string) => {
        const post = await this.getPostById(post_id);
        // Assuming Media is another model and has a create method
        // await Media.create({ post_id: post.post_id, url: media_url });
        // For simplicity, let's just log it here
        console.log(`Media uploaded for post ${post_id}: ${media_url}`);
        return post;
    }
}

export default new PostService();

