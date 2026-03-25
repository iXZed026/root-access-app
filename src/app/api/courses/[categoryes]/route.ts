import { NextRequest, NextResponse } from "next/server";

let sliceCourses = [
    { id: 1, title: "Nextjs course", score: 4, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 239, category: "backend" },
    { id: 2, title: "Reactjs course", score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 882, category: "frontend" },
    { id: 3, title: "Javascript course", score: 4.5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 12, category: "frontend" },
    { id: 4, title: "Talwind CSS course", score: 4.3, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 485, category: "frontend" },
    { id: 5, title: "CSS course", score: 3, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 637, category: "backend" },
    { id: 6, title: "Bootstrap course", score: 4.4, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 50, category: "security" },
    { id: 7, title: "Github", score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 29, category: "frontend" },
    { id: 8, title: "Network+", score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 229, category: "network" },
]

export async function GET(req: NextRequest, { params }: any) {
    const { categoryes } = await params

    try {
        let newCourses = sliceCourses.filter(course => course.category === categoryes)
        return NextResponse.json({ data: newCourses }, { status: 200 })
    }
    catch (err) {
        return NextResponse.json({ message: `Server Error: ${err}` }, { status: 500 })
    }

}
