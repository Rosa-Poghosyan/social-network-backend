import { Router } from 'express';
import * as authController from '../controllers/auth.controller.js';
import { validate } from '../middleware/validate.middleware.js';
import {loginSchema, registerSchema} from "../schemas/index.js";
import {authenticate} from "../middleware/auth.middleware.js";

const router = Router();

router.post('/login', validate(loginSchema), authController.login);
router.post('/signup', validate(registerSchema), authController.signup);
router.post('/refresh-token', authController.refreshToken);
router.post('/logout', authenticate, authController.logout);

export default router;