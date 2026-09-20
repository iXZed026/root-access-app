import { connectToDatabase } from "@/app/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import Course from "../../../../../model/Course";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const id = typeof body === "string" ? body : body?.id;

        if (!id) {
            return NextResponse.json({ message: "Instructor id is required" }, { status: 400 });
        }

        await connectToDatabase();
        const instructorCourses = await Course.find({ instructor: id }).lean();

        return NextResponse.json({ data: instructorCourses }, { status: 200 });
    } catch (err) {
        return NextResponse.json({ message: `Internal server error: ${err}` }, { status: 500 });
    }
}