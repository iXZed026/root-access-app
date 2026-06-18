import { connectToDatabase } from "@/app/lib/mongodb";
import Course from "../../../../../model/Course";
import User from "../../../../../model/User";
import { NextResponse } from "next/server";
import Instructor from "../../../../../model/Instructor";

export interface ICoursesInfo {
    coursesCount: number,
    usersCount: number,
    instructorsCount: number
}




export async function GET() {
    try {
        await connectToDatabase()

        const coursesCount = await Course.countDocuments({});;
        const usersCount = await User.countDocuments();
        const instructorsCount = await Instructor.countDocuments();
        const coursesInfo: ICoursesInfo = {
            coursesCount,
            usersCount,
            instructorsCount

        }

        return NextResponse.json({ data: coursesInfo }, { status: 200 });

    }
    catch (err) {
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}