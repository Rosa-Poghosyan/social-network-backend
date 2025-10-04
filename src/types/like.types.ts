import {ILike} from "../schemas/like.schema.js";

export type ILikeCreate = Omit<ILike, 'created_at' | 'updated_at'>;