import { connectToDatabase } from "@/app/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import Course from "../../../../../model/Course";
import { ICourse, sliceCourses } from "../route";


export async function POST(req: NextRequest) {

    const id = await req.json()

    try {

        let instructoreCourses = sliceCourses.filter((course: ICourse) => course.instructorId == id)

        // await connectToDatabase();
        // const instructoreCourses = await Course.find({ instructoreId: id }).lean()

        return NextResponse.json({ data: instructoreCourses }, { status: 200 })
    } catch (err) {
        return NextResponse.json({ message: `Internal server error: ${err}` }, { status: 599 })
    }
}