import express from "express"
import { Admin } from "../Controller/Admin.controller";

const router = express.Router();

router.post("/login",Admin.adminLogin);

export default router;
