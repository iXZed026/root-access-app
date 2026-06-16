import { connectToDatabase } from "@/app/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import User from "../../../../model/User";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        await connectToDatabase();

        const user = await User.findOne({
            email: body.email.trim(),
        });

        if (!user) {
            return NextResponse.json(
                { message: "User not found" },
                { status: 404 }
            );
        }

        const isMatch = await bcrypt.compare(
            body.password,
            user.password
        );

        if (!isMatch) {
            return NextResponse.json(
                { message: "Invalid email or password!" },
                { status: 401 }
            );
        }

        const response = NextResponse.json(
            {
                data: user,
                message: `Hi ${user.name}! Login successful!`,
            },
            { status: 200 }
        );

        response.cookies.set("userId", user._id.toString(), {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/",
            maxAge: 7 * 24 * 60 * 60,
        });

        return response;
    } catch (err) {
        console.log(err);

        return NextResponse.json(
            { message: "Failed to login" },
            { status: 500 }
        );
    }
}