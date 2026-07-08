const { Router } = require('express')
const router = Router()
const {userRegisterValidator,userLoginValidator} = require('../validates/checker.js')
const validate = require('../middewares/validator.middleware.js')
const { registerUser, loginUser } = require('../controllers.js/auth.js')


router.route("/register").post(userRegisterValidator(), validate, registerUser)
router.route("/login").post(userLoginValidator(), validate, loginUser)

module.exports = router