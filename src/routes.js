import express from 'express';
import authRoutes from './modules/auth/routes.js';
import songRoutes from './modules/songs/routes.js'
import reviewRoutes from "./modules/reviews/routes.js";
import adminRoutes from "./modules/admin/routes.js"
import superAdminRoutes from "./modules/superAdmin/routes.js"
const router = express.Router();

// console.log(router)
router.use('/auth', authRoutes);
router.use('/songs', songRoutes);
router.use("/reviews", reviewRoutes);
router.use("/admin",  adminRoutes)
router.use("/super-admin", superAdminRoutes)

export default router;