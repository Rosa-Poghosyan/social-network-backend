import {DataTypes, Model, Optional} from 'sequelize';
import sequelize from '../config/database.js';
import Post from './post.model.js';
import Comment from './comment.model.js';
import Message from './message.model.js';
import {MediaAttributes} from "../types/media.types.js";


class Media extends Model<MediaAttributes, MediaAttributes> implements MediaAttributes {
    public media_id!: bigint;
    public uuid!: string;
    public post_id?: bigint;
    public comment_id?: bigint;
    public message_id?: bigint;
    public media_url!: string;
    public media_type!: 'image' | 'video' | 'audio' | 'other';
    public created_at!: Date;

    public readonly Post?: Post;
    public readonly Comment?: Comment;
    public readonly Message?: Message;
}

Media.init(
    {
        media_id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true,
        },
        uuid: {
            type: DataTypes.CHAR(36),
            allowNull: false,
            unique: true,
        },
        post_id: {
            type: DataTypes.BIGINT,
            allowNull: true,
            references: {
                model: 'posts',
                key: 'post_id',
            },
            onDelete: 'CASCADE',
        },
        comment_id: {
            type: DataTypes.BIGINT,
            allowNull: true,
            references: {
                model: 'comments',
                key: 'comment_id',
            },
            onDelete: 'CASCADE',
        },
        message_id: {
            type: DataTypes.BIGINT,
            allowNull: true,
            references: {
                model: 'messages',
                key: 'message_id',
            },
            onDelete: 'CASCADE',
        },
        media_url: {
            type: DataTypes.STRING(255),
            allowNull: false,
        },
        media_type: {
            type: DataTypes.ENUM('image', 'video', 'audio', 'other'),
            allowNull: false,
        },
        created_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
    },
    {
        sequelize,
        modelName: 'Media',
        tableName: 'media',
        timestamps: false,
        underscored: true,
        indexes: [
            {
                name: 'idx_media_post_id',
                fields: ['post_id'],
            },
            {
                name: 'idx_media_comment_id',
                fields: ['comment_id'],
            },
            {
                name: 'idx_media_message_id',
                fields: ['message_id'],
            },
        ],
        validate: {
            oneSourceOnly() {
                const sources = [this.post_id, this.comment_id, this.message_id];
                if (sources.filter(Boolean).length !== 1) {
                    throw new Error("Media must belong to exactly one of: image, video, audio or other.");
                }
            },
        }
    }
);

export default Media;
