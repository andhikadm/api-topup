import { Router } from "express";
import * as ffController from "./ff.controller";

const router = Router();

router.post("/check-user", ffController.getFFUserInfo);

export default router;