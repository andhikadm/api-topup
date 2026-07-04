import { Router } from "express";
import * as pubgmController from "./pubgm.controller";

const router = Router();

router.post("/", pubgmController.getPUBGMUserInfo);

export default router;