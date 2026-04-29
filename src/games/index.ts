import { Router } from "express";
import mlRoutes from "./mobile-legends/ml.routes";
import ffRoutes from "./free-fire/ff.routes";
import mcggRoutes from "./magic-chess/mcgg.routes";
import pubgmRoutes from "./pubg-mobile/pubgm.routes";
import genshinRoutes from "./genshin-impact/genshin.routes";
import hsrRoutes from "./honkai-starrail/hsr.routes";
// Import routes game lainnya di sini...

const router = Router();

router.use("/mobile-legends", mlRoutes);
router.use("/free-fire", ffRoutes);
router.use("/magic-chess", mcggRoutes);
router.use("/pubg-mobile", pubgmRoutes);
router.use("/genshin-impact", genshinRoutes);
router.use("/honkai-starrail", hsrRoutes);

export default router;