import { Router } from "express";
import * as mlController from "./ml.controller";

const router = Router();

router.post("/check-user", mlController.getMLUserInfo);

export default router;