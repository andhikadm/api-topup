import { Router } from "express";
import * as ffController from "./ff.controller";

const router = Router();

router.post("/", ffController.getFFUserInfo);

export default router;