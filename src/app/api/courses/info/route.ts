import { connectToDatabase } from "@/app/lib/mongodb";
import Course from "../../../../../model/Course";
import User from "../../../../../model/User";
import { NextResponse } from "next/server";
import { sliceCourses } from "../route";
import { instructores } from "../../instructores/[id]/route";

export interface ICoursesInfo {
    coursesCount: number,
    usersCount: number,
    instructorsCount: number
}




export async function GET() {
    try {
        // await connectToDatabase()

        const coursesCount = sliceCourses.length;
        const usersCount = 42;
        // const coursesCount = await Course.countDocuments();
        // const usersCount = await User.countDocuments();
        const coursesInfo: ICoursesInfo = {
            coursesCount,
            usersCount,
            instructorsCount: instructores.length
            
        }

        return NextResponse.json({ data: coursesInfo }, { status: 200 });

    }
    catch (err) {
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}