import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

export async function POST(req) {
  try {
    const { Email, Newpassword, Confirmpassword } = await req.json();
    console.log(Email, Newpassword, Confirmpassword)
    if (!Email || !Newpassword || !Confirmpassword) {
      return NextResponse.json({
        success: false,
        message: "Please provide all fields",
      });
    }
    if (Newpassword != Confirmpassword) {
      return NextResponse.json({
        success: false,
        message: "Password and confirm password field mismatch",
      });
    }
    const checkuserexist = await prisma.user.findFirst({ where: { Email } });
    if (!checkuserexist) {
      return NextResponse.json({
        success: false,
        message: "User with this email doest not exist",
      });
    }
    const newHashPass = await bcrypt.hash(Newpassword, 10);
    const updatedUser = await prisma.user.update({
      where: { Email },
      data: {Password: newHashPass }
    });
    return NextResponse.json({
      success: true,
      message: "Password updated successfully",
      updatedUser,
    });
  } catch (error) {
    console.log("Error in reset Pass", error);
  }
}
