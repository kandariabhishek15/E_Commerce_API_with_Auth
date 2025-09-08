import express from "express"
import { login, register } from "../Controller/user.js";

const router = express.Router();

//user reiguster
//api= /api/user/register.
router.post("/register", register);

//user login
router.post("/login", login)

export default router