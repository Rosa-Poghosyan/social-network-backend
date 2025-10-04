import {Like} from "../models/index.js";
import {ILike} from "../schemas/like.schema.js";
import {ILikeCreate} from "../types/like.types.js";

class LikesService {
     addLike = async(data: ILikeCreate) =>  {
        return  Like.create({
            user_id: data.user_id,
            post_id: data.post_id
        });
    }

    removeLike = async(data: ILikeCreate) => {
        const like = await Like.findOne({where: {user_id: data.user_id, post_id: data.post_id}});
        if (!like) throw new Error('Like not found');
        await like.destroy();
        return;
    }

    getLikesByPostId = async(post_id: number): Promise<ILike[]> => {
        return Like.findAll({where: {post_id}});
    }

    getLikesByUserId = async(user_id: number): Promise<ILike[]> => {
        return Like.findAll({where: {user_id}});
    }
}

export default new LikesService();