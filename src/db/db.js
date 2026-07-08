const mongoose = require('mongoose')

async function connectdb() {
    try{
        await mongoose.connect(process.env.MONGOOSE_KEY)
        console.log("DB connected")
    }
    catch(err){
        console.log("Monogo DB connection error",err)
        process.exit(1)
    };
    
}

module.exports=connectdb