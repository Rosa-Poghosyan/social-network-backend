import {QueryInterface, DataTypes} from 'sequelize';

export async function up(queryInterface: QueryInterface) {
    await queryInterface.createTable('media', {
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
    });
    await queryInterface.addIndex('media', ['post_id'], {name: 'idx_media_post_id'});
    await queryInterface.addIndex('media', ['comment_id'], {name: 'idx_media_comment_id'});
    await queryInterface.addIndex('media', ['message_id'], {name: 'idx_media_message_id'});
    await queryInterface.sequelize.query(`
        ALTER TABLE media
            ADD CONSTRAINT check_media_source CHECK (
                (post_id IS NOT NULL AND comment_id IS NULL AND message_id IS NULL) OR
                (post_id IS NULL AND comment_id IS NOT NULL AND message_id IS NULL) OR
                (post_id IS NULL AND comment_id IS NULL AND message_id IS NOT NULL)
                )
    `);
}

export async function down(queryInterface: QueryInterface) {
    await queryInterface.dropTable('media');
}
