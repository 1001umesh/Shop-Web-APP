
import jwt from 'jsonwebtoken'
export const  checkUser=(req,res,next)=>{
    // const token=req.cookies?.token;
    // const decoded=jwt.verify(token,process.env.JWT_SECRET_KEY);
    // console.log(decoded);
    next();

}