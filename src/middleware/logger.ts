import { NextFunction, Request, Response } from "express";

const logger = (req: Request, res: Response, next: NextFunction) => {
  console.log("Hi! This is middleware logger");
  next();
};

export default logger;