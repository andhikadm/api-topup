import { Router } from "express";
import * as hsrController from "./hsr.controller";

const router = Router();

router.post("/check-user", hsrController.getHSRUserInfo);

export default router;