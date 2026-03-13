import jwt from "jsonwebtoken";
//import {auth} from '../middleware/auth.js'

const auth = (req, res, next)=>{
const token = req.headers.authorization;

try {
    jwt.verify(token, process.env.JWT_SECRET)
    next();
} catch (error) {
    res.json({success: false,message: "Invalid token"})
}
}

export default auth;