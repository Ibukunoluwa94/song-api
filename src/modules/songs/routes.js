import express from "express";
import { getAllSongs, getSongDetails } from "./controller.js";
import { protect } from "../../middlewares/auth.js";
import { authorize } from "../../middlewares/auth.js";
import {
  createSong,
  updateSong,
  deleteSong
} from "./controller.js";

const router = express.Router();

router.get("/", getAllSongs);
router.get("/:id", protect, getSongDetails);
router.post("/", protect, authorize("ADMIN"), createSong);
router.put("/:id", protect, authorize("ADMIN"), updateSong);
router.delete("/:id", protect, authorize("ADMIN"), deleteSong);


export default router;