import express from "express"
import { Admin } from "../Controller/Admin.controller";

const router = express.Router();

router.post("/signup",Admin.signupUser);
router.post("/verify-email/:token",Admin.verifyEmail);
router.post("/login",Admin.loginUser);
router.post("/logout",Admin.logoutUser)

export default router;
