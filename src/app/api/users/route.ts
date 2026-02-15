import { NextRequest, NextResponse } from "next/server"
import { connectToDatabase } from "../../lib/mongodb"
import User from "../../../../model/User";


export async function POST(req: NextRequest) {

    try {
        await connectToDatabase();
        const newUser = new User({
            userName: "",
        });
        await newUser.save()

        return NextResponse.json({ data: newUser, message: "Request New User is successfully!" }, { status: 200 });
    }
    catch (err) {
        return NextResponse.json(err, { status: 500 });
    }

}