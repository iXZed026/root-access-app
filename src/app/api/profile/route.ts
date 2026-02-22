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