import { connectToDatabase } from "@/app/lib/mongodb";
import { NextResponse, NextRequest } from "next/server";
import Course from "../../../../model/Course";

export interface IComment {
    userId: number | string;
    fullName: string;
    email: string;
    profile: string;
    commentedAt?: string;
    message: string;
}

export interface IVideo {
    videoThumbnail: string;
    courseId: number;
    title: string;
    src: string;
    comments: IComment[];
}

export interface ICourse {
    _id: number | string;
    title: string;
    videos: IVideo[];
    instructorId: number | string;
    off: number;
    score: number;
    price: number;
    description: string;
    comments: IComment[];
    courseImage: string;
    usersCount: number;
    category: string;
}

// 


export async function GET(req: NextRequest) {

    const searchParams = req.nextUrl.searchParams;
    let to = Number(searchParams.get("to"))
    let category = searchParams.get("category")

    try {
        let newCourses: ICourse[] | undefined
        let count: number | undefined;

        await connectToDatabase();

        if (!category) {
            newCourses = await Course.find({}).lean()
        }

        if (category && category !== "all") {
            newCourses = await Course.find({ category: category }).limit(to).lean()
            count = await Course.countDocuments({ category });
        } else if (category === "all") {
            newCourses = await Course.find({}).limit(to).lean()
            count = await Course.countDocuments({})
            // newCourses = newCourses.slice(0, to)
        }

        return NextResponse.json({ data: newCourses, count: count }, { status: 200 })

    } catch (err) {
        return NextResponse.json({ message: `internal server error:${err}` }, { status: 500 })
    }
}