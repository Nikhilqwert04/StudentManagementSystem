const express = require("express")
const cookieParse = require("cookie-parser")
const app = express()



app.use(cookieParse())
app.use(express.json())

const authRouter = require("./routes/auth.routes.js")
const roleRouter = require("./routes/role.router.js")

app.use("/api/v1/auth", authRouter)
app.use("/api/v1/role", roleRouter)

module.exports = app