import {IComment} from "../schemas/comment.schema.js";

export type ICommentCreate = Omit<IComment, 'comment_id' | 'created_at' | 'updated_at'> & {
    uuid?: string;
};
