import { db } from '../../config/db.js';

//Create or update reviews
export const createOrUpdateReview = async (userId, songId, data) => {
    return db.one(
        `
        INSERT INTO reviews (user_id, song_id, rating, comment)
        VALUES ($1, $2, $3, $4)
        ON CONFLICT (user_id, song_id)
        DO UPDATE SET 
            rating = EXCLUDED.rating,
            comment = EXCLUDED.comment
        RETURNING *
        `,
        [userId, songId, data.rating, data.comment]
    );
};

//get songs reviews
export const getSongReviews = async (songId) => {
    return db.any(
        `
        SELECT r.*, u.username
        FROM reviews r
        JOIN users u ON r.user_id = u.id
        WHERE r.song_id = $1
        ORDER BY r.created_at DESC`,
        [songId]
    );
};

// Delete Review (Admin)
export const deleteReview = async (reviewId) => {
  const review = await db.oneOrNone(
    `SELECT id FROM reviews WHERE id = $1`,
    [reviewId]
  );

  if (!review) {
    throw new Error("Review not found");
  }

  await db.none(
    `DELETE FROM reviews WHERE id = $1`,
    [reviewId]
  );

  return { message: "Review deleted successfully" };
};