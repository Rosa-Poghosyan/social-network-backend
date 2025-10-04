import {DataTypes, Model} from "sequelize";
import sequelize from "../config/database.js";
import {IPostCreate} from "../types/post.types.js";
import User from "./user.model.js";
import Comment from "./comment.model.js";
import Like from "./like.model.js";
import Media from "./media.model.js";
import {IPost} from "../schemas/post.schema.js";

class Post extends Model<IPost, IPostCreate> implements IPost{
    public post_id!: number;
    public uuid!: string;
    public user_id!: number
    public content!: string;
    public visibility!: 'public' | 'private' | 'followers';
    public created_at!: Date;
    public updated_at!: Date;

    public readonly User!: User;
    public readonly Comments?: Comment[];
    public readonly Likes?: Like[];
    public readonly Media?: Media[];

}

Post.init(
    {
        post_id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true,
        },
        uuid: {
            type: DataTypes.CHAR(36),
            allowNull: false,
            unique: true,
        },
        user_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
            references: {
                model: 'users',
                key: 'user_id',
            },
            onDelete: 'CASCADE',
        },
        content: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        visibility: {
            type: DataTypes.ENUM('public', 'private', 'followers'),
            allowNull: false,
            defaultValue: 'public',
        },
        created_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
        updated_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
    },
    {
        sequelize,
        modelName: 'Post',
        tableName: 'posts',
        timestamps: true,
        underscored: true,
    }
);

export default Post;
