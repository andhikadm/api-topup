import { Router } from "express";
import * as pubgmController from "./pubgm.controller";

const router = Router();

router.post("/check-user", pubgmController.getPUBGMUserInfo);

export default router;