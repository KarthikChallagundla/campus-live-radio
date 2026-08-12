import { Router } from "express";

import * as controller from "../controllers/talking.controller";

import { authenticate } from "../../../middleware/auth.middleware";

import { authorize } from "../../../middleware/authorize.middleware";

import { ROLES } from "../../../shared/constants/roles";

const router = Router();

router.post(

    "/start",

    authenticate,

    authorize(

        ROLES.ADMIN,

        ROLES.RJ

    ),

    controller.startTalking

);

router.post(

    "/stop",

    authenticate,

    authorize(

        ROLES.ADMIN,

        ROLES.RJ

    ),

    controller.stopTalking

);

router.get(

    "/state",

    authenticate,

    controller.getTalkingState

);

export default router;