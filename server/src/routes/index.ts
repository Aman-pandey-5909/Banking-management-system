import { Router } from "express";
import { genAccNo } from "../services/genAccNo.js";

const router = Router();

router.get('/gen', genAccNo)

export default router