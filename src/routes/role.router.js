import { Router } from "express";
import verifyJWT from "../middewares/auth.middleware.js";
import { roleAdmin, roleStudent } from "../controllers.js/role.js";
const router = Router()

router.route("/admin").get(verifyJWT, roleAdmin)
router.route("/student").get(verifyJWT, roleStudent)

export default router;