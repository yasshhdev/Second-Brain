
import "dotenv/config";
import type { NextFunction , Request , Response} from "express";
import jwt from "jsonwebtoken"
const JWT_PASSWORD = process.env.JWT_SECRET ?? "development-secret";

export function auth (req:Request,res:Response,next: NextFunction){

    try {

    const token = req.headers["token"] as string;
    if (!token) {return res.status(401).json("Jwt token must be provided")}

    const verified = jwt.verify(token,JWT_PASSWORD);

     if (verified){
        //@ts-ignore
        req.id = verified.id ; 
        next();
    }


    }
    catch (err) {return res.status(402).json("Something went wrong -"+err)}
        

   

}
