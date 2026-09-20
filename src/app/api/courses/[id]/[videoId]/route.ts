import { connectToDatabase } from "@/app/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
// import { ICourse, sliceCourses } from "../../route";
import Course from "../../../../../../model/Course";



export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string; videoId: string }> }) {
    try {
        const { id, videoId } = await params;

        // const course = sliceCourses.find((course: ICourse) => course.id == id as string | number);
        // const courseVideo = course?.videos.find(video => video.courseId == videoId as string | number)
        
        await connectToDatabase();
        const courseVideo = await Course.findOne(
            {
                "videos.videoId": videoId
            },
            { "videos.$": 1, videoId }
        ).lean();

        const sessions = courseVideo
        
        return NextResponse.json({ data: courseVideo, sessions }, { status: 200 })
    } catch (err) {
        return NextResponse.json({ message: `Internal server error! ${err}` }, { status: 500 })
    }
}