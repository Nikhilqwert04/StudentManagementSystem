import express from "express";
import cookieParse from "cookie-parser";
const app = express()



app.use(cookieParse())
app.use(express.json())

import authRouter from "./routes/auth.routes.js";
import roleRouter from "./routes/role.router.js";

app.use("/api/v1/auth", authRouter)
app.use("/api/v1/role", roleRouter)

export default app;