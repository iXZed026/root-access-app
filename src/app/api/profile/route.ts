import { connectToDatabase } from "@/app/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import User from "../../../../model/User";


export async function POST(req: NextRequest) {
    try {
        const myId = await req.json();

        await connectToDatabase();
        const user = await User.findById(myId);

        return NextResponse.json({ data: user }, { status: 200 });
    }
    catch (err) {
        return NextResponse.json({ message: "Failed to fetch profile" }, { status: 500 });
    }

}

export async function PUT(req: NextRequest) {
    try {
        const { _id, base64, nameInput } = await req.json();

        await connectToDatabase();
        const updatedUser = await User.findByIdAndUpdate(
            _id,
            {
                name: nameInput,
                profileImage: base64
            },
            { new: true }
        )

        return NextResponse.json({ data: updatedUser, message: "user information successfuly updated!" }, { status: 200 });
    }
    catch (err) {
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }

}