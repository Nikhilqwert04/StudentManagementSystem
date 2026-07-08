import { Router } from "express";
const router = Router()
import {userRegisterValidator,userLoginValidator} from "../validates/checker.js";
import validate from "../middewares/validator.middleware.js";
import { registerUser, loginUser } from "../controllers.js/auth.js";


router.route("/register").post(userRegisterValidator(), validate, registerUser)
router.route("/login").post(userLoginValidator(), validate, loginUser)

export default router;