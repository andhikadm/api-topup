import { Router } from "express";
import * as hokController from "./hok.controller";

const router = Router();

router.post("/", hokController.getHOKUserInfo);

export default router;