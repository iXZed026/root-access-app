import { connectToDatabase } from "@/app/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import { sliceCourses } from "../route";



export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
    try {
        const { id } = await params;

        const course = sliceCourses.find((course: any) => course.id == id)

        // await connectToDatabase();
        // const course = await Course.findById(id);

        return NextResponse.json({ data: course }, { status: 200 })
    } catch (err) {
        return NextResponse.json({ message: `Internal server error! ${err}` }, { status: 500 })
    }
}