import {DataTypes, Model} from 'sequelize';
import sequelize from "../config/database.js";
import {type NewUserAttributes, IUser} from '../types/user.types.js';
import Post from "./post.model.js";
import Comment from "./comment.model.js";
import Message from "./message.model.js";
import Like from "./like.model.js";
import Follow from "./follow.model.js";

class User extends Model<IUser, NewUserAttributes> implements IUser {
    declare user_id: number;
    declare uuid: string;
    declare username: string;
    declare email: string;
    declare password: string;
    declare first_name?: string;
    declare last_name?: string
    declare bio?: string;
    declare avatar_url?: string;
    declare cover_url?: string;
    declare is_private: boolean;
    declare created_at: Date;
    declare updated_at: Date;

    public readonly Posts?: Post[];
    public readonly Followers?: Follow[];
    public readonly Following?: Follow[];
    public readonly Comments?: Comment[];
    public readonly SentMessages?: Message[];
    public readonly ReceivedMessages?: Message[];
    public readonly Likes?: Like[];
}

User.init(
    {
        user_id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true,
        },
        uuid: {
            type: DataTypes.CHAR(36),
            allowNull: false,
            unique: true,
        },
        username: {
            type: DataTypes.STRING(50),
            allowNull: false,
            unique: true,
        },
        email: {
            type: DataTypes.STRING(100),
            allowNull: false,
            unique: true,
        },
        password: {
            type: DataTypes.STRING(255),
            allowNull: false,
        },
        first_name: {
            type: DataTypes.STRING(50),
            allowNull: true,
        },
        last_name: {
            type: DataTypes.STRING(50),
            allowNull: true,
        },
        bio: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        avatar_url: {
            type: DataTypes.STRING(255),
            allowNull: true,
        },
        cover_url: {
            type: DataTypes.STRING(255),
            allowNull: true,
        },
        is_private: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false,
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
        modelName: 'User',
        tableName: 'users',
        timestamps: false,
        underscored: true,
    }
);

export default User;