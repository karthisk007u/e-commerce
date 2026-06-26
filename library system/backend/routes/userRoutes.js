import express from 'express';
import { getUserProfile, updateUserProfile, changePassword } from '../controllers/userController.js';

const router = express.Router();

router.get('/:userId', getUserProfile);
router.patch('/:userId', updateUserProfile);
router.patch('/:userId/password', changePassword);

export default router;
