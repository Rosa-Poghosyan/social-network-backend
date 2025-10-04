import sequelize from '../config/database.js';
import User from './user.model.js';
import Post from './post.model.js';
import Follow from './follow.model.js';
import Like from './like.model.js';
import Comment from './comment.model.js';
import Message from './message.model.js';
import Media from './media.model.js';
import RefreshToken from "./refresh.token.model.js";


// User associations
User.hasMany(Post, {
    foreignKey: 'user_id',
    as: 'Posts',
    onDelete: 'CASCADE',
});
User.hasMany(Comment, {
    foreignKey: 'user_id',
    as: 'Comments',
    onDelete: 'CASCADE',
});
User.hasMany(Message, {
    foreignKey: 'sender_id',
    as: 'SentMessages',
    onDelete: 'CASCADE',
});
User.hasMany(Message, {
    foreignKey: 'receiver_id',
    as: 'ReceivedMessages',
    onDelete: 'CASCADE',
});
User.hasMany(Like, {
    foreignKey: 'user_id',
    as: 'Likes',
    onDelete: 'CASCADE',
});
User.hasMany(Follow, {
    foreignKey: 'follower_id',
    as: 'Followers',
    onDelete: 'CASCADE',
});
User.hasMany(Follow, {
    foreignKey: 'following_id',
    as: 'Following',
    onDelete: 'CASCADE',
});

// ************ Post associations ****************
Post.belongsTo(User, {
    foreignKey: 'user_id',
    as: 'User',
});
Post.hasMany(Comment, {
    foreignKey: 'post_id',
    as: 'Comments',
    onDelete: 'CASCADE',
});
Post.hasMany(Like, {
    foreignKey: 'post_id',
    as: 'Likes',
    onDelete: 'CASCADE',
});
Post.hasMany(Media, {
    foreignKey: 'post_id',
    as: 'Media',
    onDelete: 'CASCADE',
});

// ************ Follow associations ************
Follow.belongsTo(User, {
    foreignKey: 'follower_id',
    as: 'Follower',
});
Follow.belongsTo(User, {
    foreignKey: 'following_id',
    as: 'Following',
});

//*************** Like associations ******************
Like.belongsTo(User, {
    foreignKey: 'user_id',
    as: 'User',
});
Like.belongsTo(Post, {
    foreignKey: 'post_id',
    as: 'Post',
});

//**************** Comment associations *******************
Comment.belongsTo(User, {
    foreignKey: 'user_id',
    as: 'User',
});
Comment.belongsTo(Post, {
    foreignKey: 'post_id',
    as: 'Post',
});
Comment.belongsTo(Comment, {
    foreignKey: 'parent_comment_id',
    as: 'ParentComment',
});
Comment.hasMany(Comment, {
    foreignKey: 'parent_comment_id',
    as: 'Replies',
    onDelete: 'CASCADE',
});
Comment.hasMany(Media, {
    foreignKey: 'comment_id',
    as: 'Media',
    onDelete: 'CASCADE',
});

//**************** Message associations ******************
Message.belongsTo(User, {
    foreignKey: 'sender_id',
    as: 'Sender',
});
Message.belongsTo(User, {
    foreignKey: 'receiver_id',
    as: 'Receiver',
});
Message.hasMany(Media, {
    foreignKey: 'message_id',
    as: 'Media',
    onDelete: 'CASCADE',
});

// Media associations
Media.belongsTo(Post, {
    foreignKey: 'post_id',
    as: 'Post',
});
Media.belongsTo(Comment, {
    foreignKey: 'comment_id',
    as: 'Comment',
});
Media.belongsTo(Message, {
    foreignKey: 'message_id',
    as: 'Message',
});

RefreshToken.belongsTo(User, {
    foreignKey: 'user_id',
    as: 'User',
});

// Export models and sequelize instance
export { sequelize, User, Post, Follow, Like, Comment, Message, Media, RefreshToken };