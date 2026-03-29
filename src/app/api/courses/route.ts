import { connectToDatabase } from "@/app/lib/mongodb";
import { NextResponse, NextRequest } from "next/server";

let sliceCourses = [
    { id: 1, title: "Nextjs course", score: 4, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 239, category: "backend" },
    { id: 2, title: "Reactjs course", score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/flutter.webp", usersCount: 882, category: "frontend" },
    { id: 3, title: "Javascript course", score: 4.5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 12, category: "frontend" },
    { id: 4, title: "Talwind CSS course", score: 4.3, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/flutter.webp", usersCount: 485, category: "frontend" },
    { id: 5, title: "CSS course", score: 3, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 637, category: "backend" },
    { id: 6, title: "Bootstrap course", score: 4.4, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 50, category: "security" },
    { id: 7, title: "Github", score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 29, category: "frontend" },
    { id: 8, title: "Github", score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 29, category: "frontend" },
    { id: 9, title: "Github", score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 29, category: "frontend" },
    { id: 10, title: "Github", score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 29, category: "frontend" },
    { id: 11, title: "Github", score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 29, category: "frontend" },
    { id: 12, title: "Github", score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 29, category: "frontend" },
    { id: 13, title: "Github", score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 29, category: "frontend" },
    { id: 14, title: "Github", score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 29, category: "frontend" },
    { id: 15, title: "Github", score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 29, category: "network" },
];



export async function GET(req: NextRequest) {

    const searchParams = req.nextUrl.searchParams;
    let to = Number(searchParams.get("to"))
    let category = searchParams.get("category")




    try {
        let newCourses
        let count;

        if (category && category !== "all") {
                let filterCourses = sliceCourses.filter(course => course.category === category)
                count = filterCourses.length
                newCourses =  filterCourses.slice(0,to)
        } else if(category==="all"){
            newCourses = sliceCourses.slice(0, to)
            count = sliceCourses.length
        }

        // return NextResponse.json({ data: [to, category], count: sliceCourses.length }, { status: 200 })
        return NextResponse.json({ data: newCourses, count: count }, { status: 200 })

    } catch (err) {
        return NextResponse.json({ message: `internal server error:${err}` }, { status: 500 })
    }
}