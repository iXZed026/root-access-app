import { connectToDatabase } from "@/app/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import User from "../../../../model/User";
import { cookies } from "next/headers";

export async function GET() {
    try {
        const cookieStore = cookies();

        const userId = (await cookieStore).get("userId")?.value;

        if (!userId) {
            return Response.json({ message: "Not logged in" }, { status: 401 });
        }

        await connectToDatabase();
        const user = await User.findById(userId);

        return NextResponse.json({ data: user, message: "Successfuly loged in" });

    }
    catch (err) {
        return Response.json({ message: "Server Error" }, { status: 500 });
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