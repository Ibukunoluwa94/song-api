import bcrypt from "bcrypt";
import { db } from "../../config/db.js";

//Create a new admin
export const createAdmin = async (req, res) => {
  try {
    const { full_name, username, email, password } = req.body;

    const hashed = await bcrypt.hash(password, 10);

    await db.none(
      `
      INSERT INTO users (full_name, username, email, password, role, is_verified)
      VALUES ($1,$2,$3,$4,'ADMIN',true)
      `,
      [full_name, username, email, hashed]
    );

    res.status(201).json({ message: "Admin created successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

//Update admin status (active/inactive)
export const updateAdminStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowed = ["active", "suspended", "deactivated"];

    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const admin = await db.oneOrNone(
      `SELECT * FROM users WHERE id=$1 AND role='ADMIN'`,
      [req.params.id]
    );

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    await db.none(
      `UPDATE users SET status=$1 WHERE id=$2`,
      [status, req.params.id]
    );

    res.json({ message: "Admin status updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

//Get all admins (for listing in admin panel)
export const getAllAdmins = async (req, res) => {
  try {
    const admins = await db.any(
      `SELECT id, full_name, email, status
       FROM users
       WHERE role = 'ADMIN'
       ORDER BY created_at DESC`
    );

    res.json(admins);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};