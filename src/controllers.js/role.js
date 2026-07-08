import StudentModel from "../models/student.modal.js";
import ApiResponse from "../utils/api-response.js";
import ApiError from "../utils/api-error.js";
import asyncHandler from "../utils/async-handler.js";
import jwt from "jsonwebtoken";
const { JsonWebTokenError } = jwt;


const roleAdmin = asyncHandler(async (req, res)=>{
    console.log("Hii Admin")

    return res.status(200).json(new ApiResponse(200,{},"Workingg Admin"))
})

const roleStudent = asyncHandler(async (req, res)=>{
    console.log("Hii Student")

    return res.status(200).json(new ApiResponse(200,{},"Workingg Student"))
})



export {roleAdmin,roleStudent};