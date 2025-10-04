import { Router } from 'express';
import * as userController from '../controllers/user.controller.js';
import {updatePasswordSchema} from "../schemas/update.password.schema.js";
import {validate} from "../middleware/validate.middleware.js";
import {upload} from "../utils/file.upload.utils.js";
const avatarUpload = upload('avatars', ['image/jpeg', 'image/jpg', 'image/png'], 2).single('file');
const coverUpload = upload('covers', ['image/jpeg', 'image/jpg', 'image/png'], 5).single('file');


const router = Router();

router.get('/profile', userController.getUserProfile);
router.put('/profile/password', validate(updatePasswordSchema), userController.updatePassword);
router.patch('/profile', userController.updateUserProfile);
router.patch('/profile/upload-avatar', avatarUpload, userController.uploadAvatar);
router.patch('/profile/upload-cover', coverUpload, userController.uploadCoverPhoto);
router.patch('/profile/privacy', userController.updatePrivacySettings);
router.get('/search', userController.searchUsers);

router.all('/profile', (req, res) => {
    res.status(405).json({
        success: false,
        message: `Method ${req.method} Not Allowed on ${req.originalUrl}`,
    });
});

router.all('/search', (req, res) => {
    res.status(405).json({
        success: false,
        message: `Method ${req.method} Not Allowed on ${req.originalUrl}`,
    });
})

export default router;