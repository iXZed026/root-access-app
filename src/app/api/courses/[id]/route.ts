import { connectToDatabase } from "@/app/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import { ICourse, } from "../route";
import Course from "../../../../../model/Course";



export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;


        await connectToDatabase();
        const course = await Course.findById(id).lean();

        return NextResponse.json({ data: course }, { status: 200 })
    } catch (err) {
        return NextResponse.json({ message: `Internal server error! ${err}` }, { status: 500 })
    }
}


export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        const body = await req.json();

        console.log("Body:", body)

        await connectToDatabase();
        const course = await Course.findByIdAndUpdate(
            id,
            {
                $push: { comments: body }
            },
            {
                new: true
            }
        );

        return NextResponse.json({ data: course?.comments }, { status: 200 })
    } catch (err) {
        return NextResponse.json({ message: `Internal server error! ${err}` }, { status: 500 })
    }
}