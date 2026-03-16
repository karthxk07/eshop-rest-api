const jwt  = require('jsonwebtoken');

const generateToken = (userId) => {
    const secret = process.env.JWT_SECRET || "fallback_secret";
    const expiresIn = process.env.JWT_EXPIRES_IN || '1h';

    const token = jwt.sign({ id: userId }, secret, {
        expiresIn: expiresIn
    });

    return token;
}

const verifyToken = (token) => {   
    return jwt.verify(token, process.env.JWT_SECRET || "fallback_secret");
}

module.exports = {
    generateToken,
    verifyToken
}