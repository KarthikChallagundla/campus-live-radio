import { authenticate } from "../../middleware/auth.middleware";
import { Router } from "express";

import * as controller from "./auth.controller";

import {
    registerSchema,
    loginSchema
} from "./auth.validation";

import { validate } from "../../middleware/validate.middleware";

const router = Router();

router.post(

    "/register",

    validate(registerSchema),

    controller.register

);

router.post(

    "/login",

    validate(loginSchema),

    controller.login

);

router.get(

    "/me",

    authenticate,

    controller.getCurrentUser

);

router.post(

    "/logout",

    authenticate,

    controller.logout

);

export default router;