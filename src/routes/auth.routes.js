import { Router } from "express";
const router = Router()
import {userRegisterValidator,userLoginValidator} from "../validates/checker.js";
import validate from "../middewares/validator.middleware.js";
import { registerUser, loginUser, logoutUser, refreshAccessToken } from "../controllers.js/auth.js";
import verifyJWT from "../middewares/auth.middleware.js";


router.route("/register").post(userRegisterValidator(), validate, registerUser)
router.route("/refresh-token").post(refreshAccessToken)
router.route("/login").post(userLoginValidator(), validate, loginUser)
router.route("/logout").post(verifyJWT, logoutUser )

export default router;