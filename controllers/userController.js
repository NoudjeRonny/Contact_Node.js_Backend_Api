import expressAsyncHandler from 'express-async-handler';
import userModel from '../models/userModel.js';
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
// @description create user
//@route POST /api/users
//@access public
const createUser = expressAsyncHandler(async (req, res) => {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
        res.status(400);
        throw new Error("all field are mandotary");
    }
    const userAvailable = await userModel.findOne({ email });
    if (userAvailable) {
        res.status(400);
        throw new Error("this email already exist");
    }
    // hashing password
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log("Hshed password", hashedPassword);
    const user = await userModel.create(
        {
            username,
            email,
            password: hashedPassword
        });
    console.log(`User created ${user}`);
    if (user) {
        res.status(200).json({ _id: user.id, email: user.email });
    } else {
        res.status(400);
        throw new Error("User data not valid");
    }
    // Add your user registration logic here
});

// @description login the user
//@route POST /api/users
//@access public
const loginUser = expressAsyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });

    // compared password with hashedpassword
    if (user && (await bcrypt.compare(password, user.password))) {
        const accessToken = jwt.sign({
            user: {
                username: user.username,
                email: user.email,
                id: user.id,
            },
        }, process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: "15M" }
        );
        res.status(200).json({ accessToken });
    } else {

        res.status(401);
        throw new Error("email or password is not valid");
    }

});

// @description current user info
//@route GET /api/users
//@access private
const currentUser = expressAsyncHandler(async (req, res) => {
    // Add logic to fetch current user information
    res.json({ message: "Current User Information", user: req.user });
});

export { createUser, loginUser, currentUser };