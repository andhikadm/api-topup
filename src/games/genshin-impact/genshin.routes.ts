import { Router } from "express";
import * as genshinController from "./genshin.controller";

const router = Router();

router.post("/", genshinController.getGenshinUserInfo);

export default router;