import { connectToDatabase } from "@/app/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import { sliceCourses } from "../../route";
import Course from "../../../../../../model/Course";



export async function GET(req: NextRequest, { params }: { params: { id: string, videoId: string } }) {
    try {
        const { id, videoId } = await params;

        const course = sliceCourses.find(course => course.id == id as any);
        const courseVideo = course?.videos.find(video => video.courseId == videoId as any)
        const sessions = course?.videos;

        // await connectToDatabase();
        // const courseVideo = await Course.findOne(
        //     {
        //         "videos.videoId": videoId
        //     },
        //     { "videos.$" : 1,videoId}
        // );

        return NextResponse.json({ data: courseVideo,sessions }, { status: 200 })
    } catch (err) {
        return NextResponse.json({ message: `Internal server error! ${err}` }, { status: 500 })
    }
}