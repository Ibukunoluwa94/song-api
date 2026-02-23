import express from "express";
import { protect, authorize } from "../../middlewares/auth.js";
import * as adminController from "./controller.js";

const router = express.Router();

// All routes below require ADMIN
router.use(protect);
router.use(authorize("ADMIN", "SUPER_ADMIN"));

// Songs
router.post("/songs", adminController.createSong);//admin create songs
router.put("/songs/:id", adminController.updateSong);//edit songs
router.delete("/songs/:id", adminController.deleteSong);//delete songs
router.get("/songs", adminController.getAllSongs);//get all songs details
router.get("/songs/:id", adminController.getSongDetails);//get a particular song details
router.get("/songs", protect, authorize("ADMIN", "SUPER_ADMIN"), adminController.getAllSongsPage);//get songs pagination
router.put("/change-password", protect, authorize("ADMIN", "SUPER_ADMIN"), adminController.changeAdminPassword); //change admin password

// Reviews
router.get("/songs/:id/reviews", adminController.getSongReviews);
router.delete("/reviews/:reviewId", adminController.deleteReview);

// Users
router.patch("/users/:id/status", adminController.updateUserStatus);

export default router;