import { connectToDatabase } from "@/app/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import User from "../../../../model/User";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
    try {
        const { name, username, password, email } = await req.json();


        await connectToDatabase();
        let hashPassword

        if (password.lengt < 6 || !/[A-Z]/.test(password)) {
            hashPassword = password;
        } else {
            hashPassword = await bcrypt.hash(password, 10)
        }


        const newUser = new User({
            name: name,
            userName: username,
            password: hashPassword,
            email: email,
            userAccess: "user"
        })
        await newUser.save();

        const user = await User.findOne({ email: email, userName: username })

        if (!user) NextResponse.json({ message: "user notfound!" }, { status: 404 })

        return NextResponse.json({ data: user, message: `Welcome ${user.name}! Your account has been created` }, { status: 200 });

    }
    catch (err) {
        return NextResponse.json({ message: `Faild to fetch: ${err}` }, { status: 500 })
    }


}
