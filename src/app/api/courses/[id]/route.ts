import { connectToDatabase } from "@/app/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import { sliceCourses } from "../route";
import Course from "../../../../../model/Course";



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


export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
    try {
        const { id } = await params;
        const body = await req.json();

        const course = sliceCourses.find((course: any) => course.id == id)
        course?.comments.push(body)
        course?.comments.reverse();

        // await connectToDatabase();
        // const course = await Course.findByIdAndUpdate(
        //     id,
        //     {
        //         $push: { comments: body }
        //     }
        // );

        return NextResponse.json({ data: course?.comments }, { status: 200 })
    } catch (err) {
        return NextResponse.json({ message: `Internal server error! ${err}` }, { status: 500 })
    }
}