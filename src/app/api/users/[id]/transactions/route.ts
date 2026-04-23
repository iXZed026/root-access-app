import { connectToDatabase } from "@/app/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import User from "../../../../../../model/User";


export let users = [
    {
        id: 1,
        fullName: "Danyal Lotfi",
        userName: "ixzed026",
        email: "danyal.titanka24@gmail.com",
        transactions: [],
    },

    {
        id: 2,
        fullName: "Ali Kamrani",
        userName: "ali992",
        email: "ali.@gmail.com",
        transactions: [],
    },
    {
        id: 3,
        fullName: "Reza Rezayi",
        userName: "rez008",
        email: "reza@gmail.com",
        transactions: [],
    },
    {
        id: 4,
        fullName: "Mohmmad Ali Jamei",
        userName: "Jamei3@",
        email: "jamei@gmail.com",
        transactions: [],
    },

]


export async function POST(req: NextRequest) {

    const { id, newTransaction } = await req.json();

    try {

        const userIndex = users.findIndex(user => user.id == id)
        if (userIndex !== -1) {
            users[userIndex].transactions.push(newTransaction)
            const transaction = users[userIndex].transactions
            return NextResponse.json({ data: transaction }, { status: 200 })
        } else {
            return NextResponse.json({ message: "User not found!" }, { status: 404 })
        }

        // await connectToDatabase();
        // const newTransaction = await User.findByIdAndUpdate(
        //     body.id,
        //     {
        //         $push: { transactions: body.newTransaction }
        //     },
        //     { new: true }
        // )


    } catch (err) {
        return NextResponse.json({ message: `Internal server error: ${err}` }, { status: 500 })
    }
}