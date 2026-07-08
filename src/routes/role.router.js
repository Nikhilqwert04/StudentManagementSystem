const { Router } = require('express')
const verifyJWT = require('../middewares/auth.middleware')
const router = Router()

router.route = ("/admin").post(verifyJWT,)
router.route = ("/student").post(verifyJWT,)