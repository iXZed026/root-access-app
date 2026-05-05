import { connectToDatabase } from "@/app/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import Instructor from "../../../../../model/Instructor";

export interface IInteructor {
    id: string | number,
    fullName: string,
    stack: string,
    avatar: string,
}

const instructores: IInteructor[] = [
    { id: 1, fullName: "Danyal Lotfi", stack: "Fullstack Developer", avatar: "../../../images/course-no-image.png" },
    { id: 2, fullName: "Reza Saraei", stack: "Frontend Developer", avatar: "../../../images/course-no-image.png" },
    { id: 3, fullName: "Mohammad Ataei", stack: "Backend Developer", avatar: "../../../images/course-no-image.png" },
    { id: 4, fullName: "Meysam Aghaei", stack: "Network Enginear", avatar: "../../../images/course-no-image.png" },
    { id: 5, fullName: "Sara Niazi", stack: "Cyber Security Enginear", avatar: "../../../images/course-no-image.png" },
]

export async function GET(req: NextRequest,
    { params }: { params: { id: number | string } }
) {

    const { id } = await params;

    try {

        // await connectToDatabase();
        // const instructure = await Instructor.findOne({ _id: id }).lean();

        const newInstructure = instructores.find((course:IInteructor) => course.id == id)

        return NextResponse.json({ data: newInstructure }, { status: 200 });

    } catch (err) {
        return NextResponse.json({ message: `Internal Server Error: ${err}` }, { status: 500 });

    }

}