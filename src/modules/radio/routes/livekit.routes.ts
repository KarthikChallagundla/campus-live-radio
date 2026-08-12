import { Router } from "express";

import { authenticate } from "../../../middleware/auth.middleware";

import * as controller from "../controllers/livekit.controller";

const router = Router();

router.get(

    "/token",

    authenticate,

    controller.getToken

);

export default router;