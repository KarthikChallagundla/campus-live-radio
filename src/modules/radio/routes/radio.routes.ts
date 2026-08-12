import { Router } from "express";

import * as radioController from "../controllers/radio.controller";

import { authenticate } from "../../../middleware/auth.middleware";

import { authorize } from "../../../middleware/authorize.middleware";

import { ROLES } from "../../../shared/constants/roles";

const router = Router();

router.get(

    "/state",

    authenticate,

    radioController.getState

);

router.post(

    "/play",

    authenticate,

    authorize(

        ROLES.ADMIN,

        ROLES.RJ

    ),

    radioController.playSong

);

router.post(

    "/start",

    authenticate,

    authorize(

        ROLES.ADMIN,

        ROLES.RJ

    ),

    radioController.startRadio

);

router.post(

    "/next",

    authenticate,

    authorize(

        ROLES.ADMIN,

        ROLES.RJ

    ),

    radioController.nextSong

);

router.post(

    "/pause",

    authenticate,

    authorize(

        ROLES.ADMIN,

        ROLES.RJ

    ),

    radioController.pauseRadio

);

router.post(

    "/resume",

    authenticate,

    authorize(

        ROLES.ADMIN,

        ROLES.RJ

    ),

    radioController.resumeRadio

);

router.post(

    "/previous",

    authenticate,

    authorize(

        ROLES.ADMIN,

        ROLES.RJ

    ),

    radioController.previousSong

);

export default router;