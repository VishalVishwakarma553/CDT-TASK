import { PrismaClient } from "@/generated/prisma"
import { NextResponse } from "next/server"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const prisma = new PrismaClient()
export async function POST(req) {
  try {
    const {Email, Password } = await req.json();
    console.log(Email, Password);
    // check if user already exist
    const existingUser = await prisma.user.findFirst({ where: { Email } });
    if (!existingUser) {
      return NextResponse.json({
        success: false,
        message: "user with this email doest not exist",
      });
    }
    const checkPassword = await bcrypt.compare(Password, existingUser.Password);
    if(!checkPassword){
        return NextResponse.json({
        success: false,
        message: "Invalid credentials",
      });
    }
    // create jwt
    const token = jwt.sign({ id: existingUser.id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });
    const response = NextResponse.json({
      success: true,
      message: "Login successfully",
      user:existingUser,
      token,
    });
    response.cookies.set("token", token, {
      maxAge: 60 * 60 * 24,
      httpOnly: true,
      secure: false,
    });
    return response;
  } catch (error) {
    console.log("error with signup", error);
  }
}
