import { connectToDatabase } from "@/app/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import User from "../../../../model/User";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()

        await connectToDatabase();
        const user = await User.findOne({ email: body.email });

        if (!user) {
            return NextResponse.json({ message: "Invalid email or password!" }, { status: 401 })
        }

        const isMatch = await bcrypt.compare(body.password, user.password);

        if (!isMatch) {
            return NextResponse.json({ message: "Invalid email or password!" }, { status: 401 })
        }

        return NextResponse.json({ data: user, message: `Hi ${user.name}! Login is succesfuly! ` }, { status: 200 })
    }
    catch (err) {
        return NextResponse.json({ message: `Faild to fetch login: ${err}` }, { status: 500 })
    }


}