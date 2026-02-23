import express from 'express';
import { protect } from '../../middlewares/auth.js';
import { addReview, getReviews } from './controller.js';
 
const router = express.Router();

//Add review (registered user only)
router.post('/:songId', protect, addReview);

//Get reviews (all users)
router.get("/:songId", getReviews);

export default router;