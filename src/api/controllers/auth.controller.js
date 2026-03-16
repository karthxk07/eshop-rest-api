const bcrypt = require('bcrypt');
const { generateToken } = require('../../utils/jwt');
const User = require('../models/user.model');

const registerUser = async (req, res) => {
    try {
        const userData = req.body;

        //check if user already exists 
        const existingUser = await User.findOne({ email: userData.email });

        if (existingUser) {
            return res.status(400).send({
                error: true,
                message: "Email already exists"
            });
        }

        //hash password 
        const salt = parseInt(process.env.BCRYPT_SALT_ROUNDS) || 10;
        const hashedPassword = await bcrypt.hash(userData.password, salt);

        //create user
        const user = new User({
            name: userData.name,
            email: userData.email,
            password: hashedPassword
        });

        await user.save();

        //generate token
        const token = generateToken(user._id);

        //send response
        res.status(201).send({
            error: false,
            message: "User registered successfully",
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: token
            }
        });
    } catch (error) {
        res.status(500).send({
            error: true,
            message: error.message
        });
    }

}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).send({
                error: true,
                message: "Email and password are required"
            });
        }

        // Check for user
        const user = await User.findOne({ email }).select('+password');

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).send({
                error: true,
                message: "Invalid credentials"
            });
        }

        // Generate token
        const token = generateToken(user._id);

        res.status(200).send({
            error: false,
            message: "User logged in successfully",
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: token
            }
        });
    } catch (error) {
        res.status(500).send({
            error: true,
            message: error.message
        });
    }
}

module.exports = {
    registerUser,
    loginUser
}
