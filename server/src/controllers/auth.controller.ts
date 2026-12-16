import { asyncHandler } from "../services/asyncHandler.js";
import { Request, Response } from "express";
import bcrypt from "bcrypt";

import User from "../models/User.js";
import { generateToken, verifyToken } from "../utils/token.js";

export const signup = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, phone, dob, password } = req.body;
  const userExists = await User.exists({ email });
  if (userExists) return res.json({ message: "User already exists" });
  const passwordHash = await bcrypt.hash(password, 10);
  const newUser = await User.create({ name, email, phone, passwordHash, dob });
  res.status(201).json({ message: "User signed up successfully", data: "" });
});

const expiry = 2 * 24 * 60 * 60 * 1000;

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const token = req.cookies["user-login-token"];

  if (token) {
    try {
      const verToken = verifyToken(token);
      // console.log(verToken)
      return res.json({ message: "User already logged in" });
    } catch (error) {
      console.log("token expired, normal login procedures will continue");
    }
  }

  const userExists = await User.findOne({ email });
  if (!userExists) return res.json({ message: "User not found" });
  const verifyPass = await bcrypt.compare(password, userExists.passwordHash);
  if (!verifyPass) return res.json({ message: "Incorrect Password" });
  const tokenPayload = {
    userId: userExists._id.toString(),
    name: userExists.name,
    email: userExists.email,
  };
  const user_login_token = generateToken(tokenPayload, expiry);
  res.cookie("user-login-token", user_login_token, {
    httpOnly: true,
    maxAge: 1000,
  });
  return res.json({
    message: "User logged in successfully",
    data: {
      id: userExists._id,
      name: userExists.name,
      dob: userExists.dob,
      email: userExists.email,
      phone: userExists.phone,
    },
  });
});
