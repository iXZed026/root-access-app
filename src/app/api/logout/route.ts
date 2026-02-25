import { NextResponse } from "next/server";


export async function GET() {
    try {

        const response = NextResponse.json(
            { message: "Logout has been successfuly!" },
            { status: 200 }
        )

        response.cookies.set("userId", "", {
            maxAge: 0,
        })

        return response

    }
    catch (err) {
        return NextResponse.json({ message: `Server error: ${err}` }, { status: 500 })
    }
}