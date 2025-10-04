import {DataTypes, Model} from 'sequelize';
import {MessageAttributes} from "../types/message.types.js";
import sequelize from "../config/database.js";
import User from "./user.model.js";
import Media from "./media.model.js";

class Message extends Model<MessageAttributes> implements MessageAttributes {
    public message_id!: bigint;
    public uuid!: string;
    public sender_id!: bigint;
    public receiver_id!: bigint;
    public content!: string;
    public is_read!: boolean;
    public created_at!: Date;

    public readonly Sender!: User;
    public readonly Receiver!: User;
    public readonly Media?: Media[];

}

Message.init(
    {
        message_id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true,
        },
        uuid: {
            type: DataTypes.CHAR(36),
            allowNull: false,
            unique: true,
        },
        sender_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
            references: {
                model: 'users',
                key: 'user_id',
            },
            onDelete: 'CASCADE',
        },
        receiver_id: {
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
        is_read: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false,
        },
        created_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
    },
    {
        sequelize,
        modelName: 'Message',
        tableName: 'messages',
        timestamps: true,
        underscored: true,
    });

export default Message;