import { connectToDatabase } from "@/app/lib/mongodb";
import { NextResponse, NextRequest } from "next/server";

export let sliceCourses = [
    { id: 1, title: "Nextjs course", videos: [{ courseId: 1, title: "For beginers", src: "../../../videos/React.mp4", coments: [] }, { courseId: 2, title: "Install Nextjs", src: "https://caspian25.cdn.asset.aparat.com/aparat-video/05d97b80f3f47128a193717127859cd366776230-480p.mp4?wmsAuthSign=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbiI6IjMyOGE2YjMwMmVhZGJmZGQwZTcyZTI3MjdiZTA4NzI5IiwiZXhwIjoxNzc1ODM1MzMyLCJpc3MiOiJTYWJhIElkZWEgR1NJRyJ9.61e97lAY588k_bLDclJ500gVICCR9zHQb8nncdhIpk0", coments: [] }], instractorId:1,off: 0, score: 4, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 239, category: "backend" },
    { id: 2, title: "Reactjs course", videos: [{ courseId: 2, title: "For beginers", src: "", coments: [] }], instractorId:2,off: 20, score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/flutter.webp", usersCount: 882, category: "frontend" },
    { id: 3, title: "Javascript course", videos: [{ courseId: 3, title: "For beginers", src: "", coments: [] }], instractorId:3,off: 10, score: 4.5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 12, category: "frontend" },
    { id: 4, title: "Talwind CSS course", videos: [{ courseId: 4, title: "For beginers", src: "", coments: [] }], instractorId:4,off: 35, score: 4.3, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/flutter.webp", usersCount: 485, category: "frontend" },
    { id: 5, title: "CSS course", videos: [{ courseId: 5, title: "For beginers", src: "", coments: [] }], instractorId:5,off: 20, score: 3, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 637, category: "backend" },
    { id: 6, title: "Bootstrap course", videos: [{ courseId: 6, title: "For beginers", src: "", coments: [] }], instractorId:6,off: 4, score: 4.4, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 50, category: "security" },
    { id: 7, title: "Github", videos: [{ courseId: 7, title: "For beginers", src: "", coments: [] }], instractorId:7,off: 10, score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 29, category: "frontend" },
    { id: 8, title: "Github", videos: [{ courseId: 8, title: "For beginers", src: "", coments: [] }], instractorId:8,off: 70, score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 29, category: "frontend" },
    { id: 9, title: "Github", videos: [{ courseId: 9, title: "For beginers", src: "", coments: [] }], instractorId:9,off: 80, score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 29, category: "frontend" },
    { id: 10, title: "Github", videos: [{ courseId: 10, title: "For beginers", src: "", coments: [] }], instractorId:10,off: 40, score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 29, category: "frontend" },
    { id: 11, title: "Github", videos: [{ courseId: 11, title: "For beginers", src: "", coments: [] }], instractorId:12,off: 60, score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 29, category: "frontend" },
    { id: 12, title: "Github", videos: [{ courseId: 12, title: "For beginers", src: "", coments: [] }], instractorId:13,off: 100, score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 29, category: "frontend" },
    { id: 13, title: "Github", videos: [{ courseId: 13, title: "For beginers", src: "", coments: [] }], instractorId:14,off: 60, score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 29, category: "frontend" },
    { id: 14, title: "Github", videos: [{ courseId: 14, title: "For beginers", src: "", coments: [] }], instractorId:15,off: 65, score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 29, category: "frontend" },
    { id: 15, title: "Github", videos: [{ courseId: 15, title: "For beginers", src: "", coments: [] }], instractorId:16,off: 90, score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 29, category: "network" },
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
            newCourses = filterCourses.slice(0, to)
        } else if (category === "all") {
            count = sliceCourses.length
            newCourses = sliceCourses.slice(0, to)
        }

        return NextResponse.json({ data: newCourses, count: count }, { status: 200 })

    } catch (err) {
        return NextResponse.json({ message: `internal server error:${err}` }, { status: 500 })
    }
}