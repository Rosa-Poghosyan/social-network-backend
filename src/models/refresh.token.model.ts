import {DataTypes, Model} from "sequelize";
import sequelize from "../config/database.js";
import User from "./user.model.js";
import {IRefreshToken} from "../types/refresh.token.types.js";

class RefreshToken extends Model<IRefreshToken> implements IRefreshToken {
    public token_id!: number;
    public token!: string;
    public user_id!: number;
    public revoked!: boolean;
    public expires_at!: Date;
    public created_at!: Date;

    public readonly User!: User;

}

RefreshToken.init(
    {
        token_id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true,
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
        token: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        revoked: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false,
        },
        created_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
        expires_at: {
            type: DataTypes.DATE,
            allowNull: false,
            validate: {
                isFuture: (value: Date) => {
                    if (value <= new Date()) {
                        throw new Error('expires_at must be a future date');
                    }
                },
            },
        },
    },
    {
        sequelize,
        modelName: 'RefreshToken',
        tableName: 'refresh_tokens',
        timestamps: false,
        underscored: true,
    }
);

export default RefreshToken;
