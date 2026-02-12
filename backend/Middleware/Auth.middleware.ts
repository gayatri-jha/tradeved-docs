import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

interface JwtPayload {
  id: string;
  email: string;
  role: string;
}


declare global {
  namespace Express {
    interface Request {
      admin?: JwtPayload;
    }
  }
}

export const adminAuth = (req: Request, res: Response, next: NextFunction) => {
  try {
    const token =
    (req.body?.token)||
  (req.cookies?.token) ||
  (req.headers.authorization?.startsWith("Bearer ")
    ? req.headers.authorization.split(" ")[1]
    : null);

    if (!token) {
      return res.status(401).json({ success: false, message: "Unauthorized: Token missing" });
    }


    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET not defined in environment");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET) as JwtPayload;
  
    req.admin = decoded;

    next();
  } catch (error) {
    if(error instanceof Error)
      console.log(error.message)
    return res.status(401).json({ success: false, message: "Unauthorized: Invalid token" 

    });
  }
};


