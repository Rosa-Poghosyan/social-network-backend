import {Model, DataTypes} from "sequelize";
import sequelize from "../config/database.js";
import {FollowAttributes} from "../types/follow.types.js";
import User from "./user.model.js";

class Follow extends Model <FollowAttributes> implements FollowAttributes {
    public follower_id!: number;
    public following_id!: number;
    public created_at!: Date;

    public readonly Follower!: User;
    public readonly Following!: User;
}

Follow.init(
    {
        follower_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
            primaryKey: true,
            references: {
                model: 'users',
                key: 'user_id',
            },
            onDelete: 'CASCADE',
        },
        following_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
            primaryKey: true,
            references: {
                model: 'users',
                key: 'user_id',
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
        modelName: 'Follow',
        tableName: 'follows',
        timestamps: true,
        underscored: true,
    }
);
export default Follow;