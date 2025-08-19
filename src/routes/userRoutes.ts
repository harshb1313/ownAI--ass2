import { Router } from 'express';
import { listUsers, getUserDetails } from '../controllers/userController';
import { AuthToken, RequireAdmin } from '../middleware/auth';

const router = Router();

// Admin only - List all users with search and filter
router.get('/list', AuthToken, RequireAdmin, listUsers);

// User details - Users can see their own, Admins can see anyone's
router.get('/:userId', AuthToken, getUserDetails);

export default router;