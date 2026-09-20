import { connectToDatabase } from "@/app/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import User from "../../../../../../model/User";

export interface ITransactionItem {
    _id?: string;
    courseId: string;
    title: string;
    price: number;
    courseImage: string;
    category?: string;
}

export interface ITransactions {
    items: ITransactionItem[];
    transactionAmount: number;
    status: "Paid" | "Pending" | "Failed" | "Canceled";
    createdAt: Date | string;
}

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {

    const { id } = await params;

    try {
        await connectToDatabase();
        const user = await User.findById(id).lean();
        
        if (!user) {
            return NextResponse.json({ message: "User not found!" }, { status: 404 });
        }

        const transactions = user.transactions || [];
        
        const formattedTransactions = transactions.map((trans: ITransactions) => ({
            ...trans,
            createdAt: trans.createdAt ? new Date(trans.createdAt).toISOString() : new Date().toISOString()
        }));

        return NextResponse.json({ data: formattedTransactions }, { status: 200 })

    } catch (err) {
        return NextResponse.json({ 
            message: `Internal server error: ${err}` 
        }, { status: 500 })
    }
}

export async function POST(req: NextRequest) {

    const { id, newTransaction } = await req.json();

    try {
        await connectToDatabase();
        
        // اطمینان از وجود createdAt
        if (!newTransaction.createdAt) {
            newTransaction.createdAt = new Date().toISOString();
        }

        if (!newTransaction.status) {
            newTransaction.status = "Pending";
        }

        const user = await User.findByIdAndUpdate(
            id,
            {
                $push: { transactions: newTransaction }
            },
            { new: true }
        )

        if (!user) {
            return NextResponse.json({ message: "User not found!" }, { status: 404 });
        }

        return NextResponse.json({ 
            data: user.transactions, 
            message: "Transaction added successfully" 
        }, { status: 200 })

    } catch (err) {
        return NextResponse.json({ 
            message: `Internal server error: ${err}` 
        }, { status: 500 })
    }
}