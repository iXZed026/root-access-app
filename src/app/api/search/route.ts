import { NextRequest, NextResponse } from "next/server";
import { ICourse } from "../courses/route";
import { connectToDatabase } from "@/app/lib/mongodb";
import Course from "../../../../model/Course";


export async function POST(req: NextRequest) {
    try {

        const text = await req.json();
        let newCourses: ICourse[] | [];

        await connectToDatabase()
        newCourses = await Course.find({
            title: {
                $regex: text,
                $options: "i",
            }
        })

        // const checkWithStart = sliceCourses.filter((item: ICourse) => {
        //     return item.title.toLowerCase().startsWith(text.toLowerCase());
        // })

        // if (checkWithStart.length > 0) {
        //     newCourses = checkWithStart;
        // } else {
        //     newCourses = sliceCourses.filter((item: ICourse) => {
        //         return item.title.toLowerCase().includes(text.toLowerCase());
        //     })
        // }

        return NextResponse.json({ data: newCourses }, { status: 200 })

    } catch (err) {
        return NextResponse.json({ message: "Internal server error! ", err }, { status: 500 })
    }
}