import { Router } from "express";
import * as mcggController from "./mcgg.controller";

const router = Router();

router.post("/", mcggController.getMCGGUserInfo);

export default router;