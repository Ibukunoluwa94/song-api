import * as reviewService from './service.js';
import { reviewSchema } from './validation.js';

//Create or Update Review
export const addReview = async (req, res) => {
    try{
        const { error } = reviewSchema.validate(req.body);
        if (error) {
            return res.status(400).json({
                message: error.details[0].message
            });
        }

        const review = await reviewService.createOrUpdateReview(
            req.user.id,
            req.params.songId,
            req.body
        );
        res.status(201).json(review);
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

//get Reviews
export const getReviews = async (req, res) => {
    try{
        const reviews = await reviewService.getSongReviews(req.params.songId);
        res.json(reviews);

    }catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};