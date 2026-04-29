import { Router } from "express";
import * as mcggController from "./mcgg.controller";

const router = Router();

router.post("/check-user", mcggController.getMCGGUserInfo);

export default router;