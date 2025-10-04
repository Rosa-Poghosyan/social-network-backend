import {Model, DataTypes} from "sequelize";
import {CommentAttributes} from "../types/comment.types.js";
import sequelize from "../config/database.js";
import User from "./user.model.js";
import Post from "./post.model.js";
import Media from "./media.model.js";


class Comment extends Model<CommentAttributes> implements CommentAttributes {
    public comment_id!: number;
    public uuid!: string;
    public user_id!: number;
    public post_id!: number;
    public content!: string;
    public parent_comment_id?: number | null;
    public created_at!: Date;
    public updated_at!: Date;

    public readonly User?: User;
    public readonly Post?: Post;
    public readonly ParentComment?: Comment;
    public readonly Replies?: Comment[];
    public readonly Media?: Media[];

}

Comment.init(
    {
        comment_id: {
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
        post_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
            references: {
                model: 'posts',
                key: 'post_id',
            },
            onDelete: 'CASCADE',
        },
        content: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        parent_comment_id: {
            type: DataTypes.BIGINT,
            allowNull: true,
            references: {
                model: 'comments',
                key: 'comment_id',
            },
            onDelete: 'CASCADE',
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
        modelName: "Comment",
        tableName: "comments",
        timestamps: true,
        underscored: true,
        indexes: [
            { name: "idx_post_id", fields: ["post_id"] }
        ]
    }
);
export default Comment;