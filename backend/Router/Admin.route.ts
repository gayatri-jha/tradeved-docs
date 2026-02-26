import express from "express"
import { Admin } from "../Controller/Admin.controller";
import upload from "../Config/multer";
import { adminAuth } from "../Middleware/Auth.middleware";

const router = express.Router();

router.post("/signup",upload.single("file"),Admin.signupUser);
router.post("/verify-email/:token",Admin.verifyEmail);
router.post("/login",Admin.loginUser);
router.post("/logout",Admin.logoutUser)
router.patch("/update-profile",adminAuth,upload.single("file"),Admin.updateProfile);

export default router;
