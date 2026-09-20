import { connectToDatabase } from "@/app/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import Instructor from "../../../../../model/Instructor";

export interface IInteructor {
    id: string | number,
    fullName: string,
    stack: string,
    avatar: string,
}



export async function GET(req: NextRequest,
    { params }: { params: Promise<{ id: number | string }> }
) {

    const {id}  = await params;

    try {

        await connectToDatabase();
        const instructures = await Instructor.findById(id ).lean();

        // const instructure = instructores.find((course: IInteructor) => course.id == id)

        return NextResponse.json({ data: instructures }, { status: 200 });

    } catch (err) {
        return NextResponse.json({ message: `Internal Server Error: ${err}` }, { status: 500 });

    }

}