import { connectToDatabase } from "@/app/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import Course from "../../../../../model/Course";
import { ICourse } from "../route";


export async function POST(req: NextRequest) {

    const title = await req.json()

    try {
        let courses: ICourse[] | [] = []
        await connectToDatabase();


        switch (title?.toUpperCase()) {

            case "NEW":
                courses = await Course.find({})
                    .sort({ createdAt: -1 })
                    .limit(4)
                    .lean();

                break;
            case "POPULAR":
                courses = await Course.find({})
                    .sort({ score: -1 })
                    .limit(4)
                    .lean();
                break;
            default:
                break;
        }

        return NextResponse.json({ data: courses }, { status: 200 })

    } catch (err) {
        return NextResponse.json({ message: "Internal server error: " }, { status: 500 })
    }
}