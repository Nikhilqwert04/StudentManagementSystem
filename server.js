require("dotenv").config({ path: './src/.env' })
const app = require("./src/app")
const connectdb = require("./src/db/db.js")

connectdb()
    .then(() => {
        app.listen(3000, () => {
            console.log("Server is Running on port 3000")
        })

    })
    .catch((err)=>{
        console.log("MonogoDB connection error",err)
        process.exit(1)
    })