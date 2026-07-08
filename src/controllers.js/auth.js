import StudentModel from '../models/student.modal.js';
import ApiResponse from '../utils/api-response.js';
import ApiError from '../utils/api-error.js';
import asyncHandler from '../utils/async-handler.js';
import { sendMail, emailVerificationMailGenContent, forgotPasswordMailGenContent } from '../utils/mail.js';
import jwt from 'jsonwebtoken';
const { JsonWebTokenError } = jwt;

const genrateAccessAndRefreshToken = async (userID) => {
	try {
		const user = await StudentModel.findById(userID);
		const accessToken = user.generateAccessToken();
		const refreshToken = user.generateRefreshToken();

		user.refreshtoken = refreshToken;
		await user.save({ validateBeforeSave: false });
		return { accessToken, refreshToken };
	} catch (error) {
		throw new ApiError(500, 'Something Went Wrong White Genreting access token');
	}
};

const registerUser = asyncHandler(async (req, res) => {
	console.log('req.body:', req.body);
	const { email, username, password, role } = req.body;

	const existedUser = await StudentModel.findOne({
		$or: [{ username }, { email }],
	});

	if (existedUser) {
		throw new ApiError(400, 'User Already registered');
	}

	const user = new StudentModel({
		email,
		username,
		password,
		role,
		isEmailVerified: false,
	});

	const { unHashedToken, HashedToken, tokenExpiry } = user.generateTemporaryToken();

	user.emailVerficationToken = HashedToken;
	user.emailVerficationExpiry = tokenExpiry;

	await user.save({ validateBeforeSave: false });

	await sendMail({
		email: user?.email,
		subject: 'Please verify your email',
		mailgenContent: emailVerificationMailGenContent(
			user.username,
			`http://localhost:5173/verify-email/${unHashedToken}`
		),
	});

	const createdUser = await StudentModel.findById(user._id).select(
		'-password -refreshtoken -emailVerficationToken -emailVerficationExpiry'
	);

	if (!createdUser) {
		throw new ApiError(500, 'Something went wrong while registreing the user');
	}

	return res
		.status(201)
		.json(
			new ApiResponse(
				200,
				{ user: createdUser },
				'User registered succesfully and verification sent to your email'
			)
		);
});

const loginUser = asyncHandler(async (req, res) => {
	const {email, password} = req.body;

	const user = await StudentModel.findOne({
		email: email,
	});

	if (!user) {
		throw new ApiError(404, 'User not Found');
	}

	const isPasswordValid = await user.isPasswordCorrect(password);
	if (!isPasswordValid) {
		throw new ApiError(401, 'Invalid user credentials');
	}

	const { accessToken, refreshToken } = await genrateAccessAndRefreshToken(user._id);

	const loggedInUser = await StudentModel.findById(user._id).select(
		'-password -refreshtoken -emailVerficationToken -emailVerficationExpiry'
	);

	const option = {
		httpOnly: true,
		secure: true,
	};

	res.cookie('refreshToken', refreshToken, option).cookie('accessToken', accessToken, option);

	if (user.role === 'admin') {
		return res.redirect('/api/v1/role/admin');
	}

	if (user.role === 'student') {
		return res.redirect('/api/v1/role/student');
	}

	return res
		.status(200)
		.json(new ApiResponse(200, { user: loggedInUser, accessToken, refreshToken }, 'User Logged in Succesfully'));
});

export { registerUser, genrateAccessAndRefreshToken, loginUser };
