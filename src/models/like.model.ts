import {DataTypes, Model} from "sequelize";
import sequelize from "../config/database.js";
import {LikeAttributes} from "../types/like.types.js";
import User from "./user.model.js";
import Post from "./post.model.js";

class Like extends Model<LikeAttributes> implements LikeAttributes {
    public user_id!: number;
    public post_id!: number
    public created_at!: Date;

    public readonly User!: User;
    public readonly Post?: Post;


}

Like.init(
    {
        user_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
            primaryKey: true,
            references: {
                model: 'users',
                key: 'user_id',
            },
            onDelete: 'CASCADE',
        },
        post_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
            primaryKey: true,
            references: {
                model: 'posts',
                key: 'post_id',
            },
            onDelete: 'CASCADE',
        },
        created_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
    },
    {
        sequelize,
        modelName: 'Like',
        tableName: 'likes',
        timestamps: true,
        underscored: true,
        indexes: [
            {name: "idx_post_id", fields: ["post_id"]}
        ]
    });

export default Like;