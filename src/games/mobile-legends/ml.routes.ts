import { Router } from "express";
import * as mlController from "./ml.controller";

const router = Router();

router.post("/", mlController.getMLUserInfo);

export default router;