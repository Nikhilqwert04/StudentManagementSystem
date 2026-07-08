import {validationResult} from "express-validator";
import ApiError from "../utils/api-error.js";

const validate = (req,res,next)=>{
    const error = validationResult(req)

    if(error.isEmpty()){
        return next()
    }

    const allError = []
    error.array().map((err)=>allError.push({
        [err.path]:err.msg
    }))
    next(new ApiError(422,"Recieved data is not valid",allError))
}

export default validate;
