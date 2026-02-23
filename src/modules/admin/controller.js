import * as songService from "../songs/service.js";
import * as reviewService from "../reviews/service.js";
import { db } from "../../config/db.js";
import bcrypt from 'bcrypt';

/* ================= SONGS ================= */

//Create Songs
export const createSong = async (req, res) => {
  try {
    const song = await songService.createSong(req.body);
    res.status(201).json(song);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

//Edit songs
export const updateSong = async (req, res) => {
  try {
    const song = await songService.updateSong(req.params.id, req.body);
    res.json(song);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

//Delete Songs
export const deleteSong = async (req, res) => {
  try {
    await songService.deleteSong(req.params.id);
    res.json({ message: "Song deleted successfully" });
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

//View all songs
export const getAllSongs = async (req, res) => {
  try {
    const songs = await songService.getSongs(req.query);
    res.json(songs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//Get a song details
export const getSongDetails = async (req, res) => {
  try {
    const song = await songService.getSongById(req.params.id);
    if (!song) return res.status(404).json({ message: "Song not found" });
    res.json(song);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//Get songs (pagination)
export const getAllSongsPage = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const offset = (page - 1) * limit;

    const songs = await db.any(
      `
      SELECT *, count(*) OVER() AS total_count
      FROM songs
      ORDER BY created_at DESC
      LIMIT $1 OFFSET $2
      `,
      [limit, offset]
    );

    const total = songs.length > 0 ? songs[0].total_count : 0;

    res.json({
      page: Number(page),
      limit: Number(limit),
      total,
      data: songs
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ================= REVIEWS ================= */

//View a song reviews
export const getSongReviews = async (req, res) => {
  try {
    const reviews = await reviewService.getSongReviews(req.params.id);
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//Delete a song review
export const deleteReview = async (req, res) => {
  try {
    const result = await reviewService.deleteReview(req.params.reviewId);
    res.json({ message: "Review deleted",
      result
     });
  } catch (err) {
    console.error(err)
    res.status(404).json({ message: err.message });
  }
};

/* ================= USERS ================= */

//Update user status
export const updateUserStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowed = ["active", "suspended", "deactivated"];

    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    await db.none(
      `UPDATE users SET status=$1 WHERE id=$2`,
      [status, req.params.id]
    );

    res.json({ message: "User status updated" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//Change Admin password
export const changeAdminPassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const admin = await db.oneOrNone(
      `SELECT * FROM users WHERE id = $1`,
      [req.user.id]
    );

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    const match = await bcrypt.compare(currentPassword, admin.password);

    if (!match) {
      return res.status(400).json({ message: "Current password is incorrect" });
    }

    const hashed = await bcrypt.hash(newPassword, 10);

    await db.none(
      `UPDATE users SET password=$1 WHERE id=$2`,
      [hashed, admin.id]
    );

    res.json({ message: "Password changed successfully" });
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: err.message });
  }
};