import express from "express";
import { protect, authorize } from "../../middlewares/auth.js";
import * as superAdminController from "./controller.js";

const router = express.Router();

router.post(
  "/create-admin",
  protect,
  authorize("SUPER_ADMIN"),
  superAdminController.createAdmin
);

router.patch(
  "/admins/:id/status",
  protect,
  authorize("SUPER_ADMIN"),
  superAdminController.updateAdminStatus
);

router.get(
  "/admins",
  protect,
  authorize("SUPER_ADMIN"),
  superAdminController.getAllAdmins
);
export default router;