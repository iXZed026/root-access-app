import mongoose from "mongoose";

const uri = process.env.MONGODB_URI as string
if (!uri) throw new Error("Check your conection string");

let isConnect = false;

export async function connectToDatabase() {

    if (isConnect) {
        await console.log("Database already connected!");
    } else {
        try {
             mongoose.connect(uri, { dbName: "rootAccess" });
            isConnect = true;
            console.log("Connected to databass successfuly!")
        }
        catch (err) {
            console.log("Connect fail: ", err)
        }
    }

}