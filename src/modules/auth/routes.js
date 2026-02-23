import express from 'express';
import { register, login, verifyOTPcontroller, forgotPasswordController, resetPasswordController } from './controller.js';
import { validate } from "../../middlewares/validate.js";
import { registerSchema, loginSchema } from './validation.js';

const router = express.Router();
// //test
// router.get("/test", (req, res) => {
// res.send("Auth working");
// });
//routes
router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);
router.post("/verify-otp", verifyOTPcontroller);
router.post("/forgot-password", forgotPasswordController);
router.post("/reset-password", resetPasswordController);

export default router;