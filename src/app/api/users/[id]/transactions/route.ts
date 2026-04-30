import { connectToDatabase } from "@/app/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import User from "../../../../../../model/User";
import { TMyProfile } from "@/context/MyProfileProvider";
import { TCart } from "@/context/CartProvider";

export interface ITransactions {
    id: number
    items: TCart[]
    transactionAmout: number,
    createdAt: Date | string;
    status: "Paid" | "Pending" | "Failed" | "Canceled";
}

export interface IUser {
    id: string | number,
    fullName: string,
    userName: string,
    email: string,
    transactions: ITransactions[],
}

export let users: IUser[] = [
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

export async function GET(req: NextRequest, { params }: { params: { id: string | number } }) {

    const { id } = await params;

    try {

        const findUser: IUser | undefined = users.find((user: IUser) => user.id == id)
        const transactions = findUser?.transactions;

        // await connectToDatabase();
        // const newTransaction = await User.findByIdAndUpdate(
        //     body.id,
        //     {
        //         $push: { transactions: body.newTransaction }
        //     },
        //     { new: true }
        // )

        return NextResponse.json({ data: transactions }, { status: 200 })

    } catch (err) {
        return NextResponse.json({ message: `Internal server error: ${err}` }, { status: 500 })
    }
}


export async function POST(req: NextRequest) {

    const { id, newTransaction } = await req.json();

    try {

        const userIndex: number = users.findIndex((user: IUser) => user.id == id)
        users[userIndex].transactions.push(newTransaction)
        if (userIndex !== -1) {
            const transaction: ITransactions[] = users[userIndex].transactions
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