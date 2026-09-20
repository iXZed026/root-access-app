import { connectToDatabase } from "@/app/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import User from "../../../../../../model/User";

export interface IUsersPatams {
    params: Promise<{ id: number | string }>
}

export async function GET(req: NextRequest, { params }: IUsersPatams) {
    const { id } = await params;

    try {
        await connectToDatabase();
        const user = await User.findById(id).select("myCourses transactions").lean();

        if (!user) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        return NextResponse.json({ data: user }, { status: 200 });
    } catch (err) {
        return NextResponse.json({ message: `Internal Server Error: ${err}` }, { status: 500 });
    }
}