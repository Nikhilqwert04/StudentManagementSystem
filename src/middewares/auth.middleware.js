import StudentModel from '../models/student.modal.js';
import ApiError from '../utils/api-error.js';
import asyncHandler from '../utils/async-handler.js';
import jwt from 'jsonwebtoken';

const verifyJWT = asyncHandler(async (req, res, next) => {
	const token = req.cookies?.accessToken || req.header('Authorization')?.replace('Bearer ', '');

	if (!token) {
		throw new ApiError(401, 'Unothrized token');
	}

	try {
		const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
		const user = await StudentModel.findById(decodedToken?._id).select(
			'-password -refreshtoken -emailVerficationExpiry -emailVerficationToken'
		);
		if (!user) {
			throw new ApiError(401, 'Invalid access Token');
		}
		req.user = user;
		next();
	} catch (err) {
		throw new ApiError(401, err?.message || 'Invalid access token');
	}
});

export const verifyRole = (req, res, next) => {
    if (!req.user || (req.user.role !== 'student' && req.user.role !== "admin")) {
        return next(new ApiError(403, "Forbidden: You don't have permission"));
    }
    next();
}

export const verifyAdmin = (req, res, next) => {
    if (!req.user ||  req.user.role !== "admin"){
        return next(new ApiError(403, "Forbidden: You don't have permission"));
    }
    next();
}




export default verifyJWT;
