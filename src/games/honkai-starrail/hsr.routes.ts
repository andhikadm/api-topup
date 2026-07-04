import { Router } from "express";
import * as hsrController from "./hsr.controller";

const router = Router();

router.post("/", hsrController.getHSRUserInfo);

export default router;