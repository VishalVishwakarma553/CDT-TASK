import { PrismaClient } from "@/generated/prisma"
import { NextResponse } from "next/server"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const prisma = new PrismaClient()

export async function POST(req){
    try{
        const {Firstname, Lastname, Email, Password} = await req.json()
        console.log(Firstname, Lastname, Email, Password)
        // check if user already exist
        const existingUser = await prisma.user.findFirst({where:{Email}})
        if(existingUser){
            return NextResponse.json({success:false, message: "user already exists"})
        }
        const hashedPassword = await bcrypt.hash(Password,10)
        const user = await prisma.user.create({
            data:{
                FirstName:Firstname,
                LastName:Lastname,
                Email:Email,
                Password:hashedPassword
            }
        })
        // create jwt 
        const token = jwt.sign({id:user.id}, process.env.JWT_SECRET, {expiresIn:"1d"})
        const response = NextResponse.json({
            success:true,
            message:"User created successfully",
            user,
            token
        })
        response.cookies.set("token", token, {maxAge:60*60*24, httpOnly:true, secure:false})
        return response
    }catch(error){
        console.log("error with signup", error)
    }
}