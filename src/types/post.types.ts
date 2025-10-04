import {IPost} from "../schemas/post.schema.js";

export type IPostCreate = Omit<IPost, 'post_id' | 'created_at' | 'updated_at'> & {
    uuid?: string;
};