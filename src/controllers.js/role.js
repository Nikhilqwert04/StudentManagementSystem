import StudentModel from "../models/student.modal.js";
import ApiResponse from "../utils/api-response.js";
import ApiError from "../utils/api-error.js";
import asyncHandler from "../utils/async-handler.js";
import jwt from "jsonwebtoken";
import { registerUser } from "./auth.js";
const { JsonWebTokenError } = jwt;

const roleAdmin = asyncHandler(async (req, res) => {
  const user = await StudentModel.find({ role: "student" });

  return res.status(200).json(new ApiResponse(200, user, "Workingg Admin"));
});

const roleStudent = asyncHandler(async (req, res) => {
  const user = req.user;
  return res.status(200).json(new ApiResponse(200, user, "Workingg Student"));
});

const deleteStudent = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!id) {
    throw new ApiError(400, "Someting Went Wrong");
  }
  const user = await StudentModel.deleteOne({ _id: id });

  return res
    .status(200)
    .json(new ApiResponse(200, user, "Student Deleted Successfully"));
});

const addNewStudent = asyncHandler(async (req, res, next) => {
    return registerUser(req, res, next);
});
export { roleAdmin, roleStudent, deleteStudent, addNewStudent };
