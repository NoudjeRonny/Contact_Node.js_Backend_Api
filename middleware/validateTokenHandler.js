import expressAsyncHandler from "express-async-handler";
import jwt from 'jsonwebtoken';

const validateToken = expressAsyncHandler(async (req, res, next) => {
    let token;
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith("Bearer ")) {
        token = authHeader.split(" ")[1]; // Correctly split the token

        if (!token) {
            return res.status(401).json({ message: "User is not authorized or token is missing" });
        }

        jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, decoded) => {
            if (err) {
                return res.status(401).json({ message: "User is not authorized" });
            }
            req.user = decoded.user; // Attach decoded user info to request
            next(); // Call next middleware
        });
    } else {
        res.status(401).json({ message: "Authorization header is missing or malformed" });
    }
});

export default validateToken;