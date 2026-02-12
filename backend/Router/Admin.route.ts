import express from "express"
import { Admin } from "../Controller/Admin.controller";

const router = express.Router();

router.post("/login",Admin.adminLogin);
router.post("/logout",Admin.adminLogout)

export default router;
