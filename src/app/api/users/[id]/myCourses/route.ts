import { connectToDatabase } from "@/app/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import User from "../../../../../../model/User";
import { users } from "../transactions/route";

export interface IUsersPatams {
    params: { id: number | string }
}

export async function GET(req: NextRequest, { params }: IUsersPatams) {

    const { id } = await params

    try {

        const findUser = users.find(user => user.id == id);
        const myCourse = findUser?.transactions

        //combine items of transactuons in a array
        // for (let i = 0; i < courses.length; i++) {
        //     for (let j = 0; j < courses[i].length; j++) {
        //         combineCourses.push(courses[i][j])
        //     }
        // }


        // await connectToDatabase();
        // const myCourses = await User.findById(id).select("myCourses").lean()

        return NextResponse.json({ data: findUser }, { status: 200 })
    } catch (err) {
        return NextResponse.json({ message: `Internal Server Error: ${err}` }, { status: 500 })
    }
}