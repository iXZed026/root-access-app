import { connectToDatabase } from "@/app/lib/mongodb";
import { NextResponse, NextRequest } from "next/server";
import Course from "../../../../model/Course";

export interface IComment {
    userId: number | string;
    fullName: string;
    email: string;
    profile: string;
    commentedAt: string;
    message: string;
}

export interface IVideo {
    videoThumbnail: string;
    courseId: number;
    title: string;
    src: string;
    comments: IComment[];
}

export interface ICourse {
_id: number;
    title: string;
    videos: IVideo[];
    instructorId: number | string;
    off: number;
    score: number;
    price: number;
    description: string;
    comments: IComment[];
    courseImage: string;
    usersCount: number;
    category: string;
}

export let sliceCourses: ICourse[] = [
    { _id: 1, title: "Nextjs course", videos: [{ videoThumbnail: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2025/11/ReactJS-Course.webp", courseId: 1, title: "For beginers", src: "../../../videos/Next.mp4", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.jpg", commentedAt: "2026/16/1", message: "This course is the best. Tank you!" }] }, { videoThumbnail: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2025/11/ReactJS-Course.webp", courseId: 2, title: "Install Nextjs", src: "../../../videos/React.mp4", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.jpg", commentedAt: "2026/16/1", message: "This course is the best. Tank you!" }] }], instructorId: "6a2f98cbea59281cd2a2be82", off: 0, score: 4, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.jpg", commentedAt: "2026/16/1", message: "This course is the best. Tank you!" }, { userId: 2, fullName: "Mobina Zarei", email: "Mobina@gmail.com", profile: "/images/course-no-image.png", commentedAt: "2026/13/3", message: "Great!" }, { userId: 3, fullName: "Mohammad Ariyayi", email: "Mohammad@gmail.com", profile: "/images/course-no-image.png", commentedAt: "2026/5/1", message: "Awsome Course!" }], courseImage: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2025/07/29-1.webp", usersCount: 239, category: "backend" },

    { _id: 2, title: "Reactjs course", videos: [{ videoThumbnail: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2025/11/ReactJS-Course.webp", courseId: 2, title: "For beginers", src: "", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.jpg", commentedAt: "2026/16/1", message: "This course is the best. Tank you!" }] }], instructorId: "6a2f98cbea59281cd2a2be83", off: 20, score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.JPG", commentedAt: "2026/2/1", message: "slm dadash" }], courseImage: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2025/11/ReactJS-Course.webp", usersCount: 882, category: "frontend" },

    { _id: 3, title: "Javascript course", videos: [{ videoThumbnail: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2025/11/ReactJS-Course.webp", courseId: 3, title: "For beginers", src: "", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.jpg", commentedAt: "2026/16/1", message: "This course is the best. Tank you!" }] }], instructorId: "6a2f98cbea59281cd2a2be84", off: 10, score: 4.5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.JPG", commentedAt: "2026/2/1", message: "slm dadash" }], courseImage: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2024/11/js22-min.webp", usersCount: 12, category: "frontend" },

    { _id: 4, title: "Talwind CSS course", videos: [{ videoThumbnail: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2025/11/ReactJS-Course.webp", courseId: 4, title: "For beginers", src: "", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.jpg", commentedAt: "2026/16/1", message: "This course is the best. Tank you!" }] }], instructorId: "6a2f98cbea59281cd2a2be85", off: 35, score: 4.3, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.JPG", commentedAt: "2026/2/1", message: "slm dadash" }], courseImage: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2025/07/30-1.webp", usersCount: 485, category: "frontend" },

    { _id: 5, title: "CSS course", videos: [{ videoThumbnail: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2025/11/ReactJS-Course.webp", courseId: 5, title: "For beginers", src: "", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.jpg", commentedAt: "2026/16/1", message: "This course is the best. Tank you!" }] }], instructorId: "6a2f98cbea59281cd2a2be86", off: 20, score: 3, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.JPG", commentedAt: "2026/2/1", message: "slm dadash" }], courseImage: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2025/07/57-1.webp", usersCount: 637, category: "frontend" },

    { _id: 6, title: "Bootstrap course", videos: [{ videoThumbnail: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2025/11/ReactJS-Course.webp", courseId: 6, title: "For beginers", src: "", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.jpg", commentedAt: "2026/16/1", message: "This course is the best. Tank you!" }] }], instructorId: "6a2f98cbea59281cd2a2be84", off: 4, score: 4.4, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "ht/images/Me.JPG", commentedAt: "2026/2/1", message: "slm dadash" }], courseImage: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2023/12/img-20230818-183742-944-768x432-6586228fa5797_27_11zon.webp", usersCount: 50, category: "frontend" },
    { _id: 7, title: "NodeJS course", videos: [{ videoThumbnail: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2025/11/ReactJS-Course.webp", courseId: 7, title: "For beginers", src: "", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.jpg", commentedAt: "2026/16/1", message: "This course is the best. Tank you!" }] }], instructorId: "6a2f98cbea59281cd2a2be85", off: 10, score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.JPG", commentedAt: "2026/2/1", message: "slm dadash" }], courseImage: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2023/12/ezgif.com-jpg-to-webp-converted-22-1.webp", usersCount: 29, category: "backend" },
    { _id: 8, title: "C# course", videos: [{ videoThumbnail: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2025/11/ReactJS-Course.webp", courseId: 8, title: "For beginers", src: "", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.jpg", commentedAt: "2026/16/1", message: "This course is the best. Tank you!" }] }], instructorId: "6a2f98cbea59281cd2a2be85", off: 70, score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.JPG", commentedAt: "2026/2/1", message: "slm dadash" }], courseImage: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2025/11/c-sharp.webp", usersCount: 29, category: "backend" },
    { _id: 9, title: "Security course", videos: [{ videoThumbnail: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2023/12/ezgif.com-jpg-to-webp-converted-25-1.webp", courseId: 9, title: "For beginers", src: "", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.jpg", commentedAt: "2026/16/1", message: "This course is the best. Tank you!" }] }], instructorId: "6a2f98cbea59281cd2a2be86", off: 80, score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.JPG", commentedAt: "2026/2/1", message: "slm dadash" }], courseImage: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2025/11/web-pentesting.webp", usersCount: 29, category: "security" },
    { _id: 10, title: "Network+ course", videos: [{ videoThumbnail: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2023/12/ezgif.com-jpg-to-webp-converted-25-1.webp", courseId: 10, title: "For beginers", src: "", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.jpg", commentedAt: "2026/16/1", message: "This course is the best. Tank you!" }] }], instructorId: "6a2f98cbea59281cd2a2be82", off: 40, score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.JPG", commentedAt: "2026/2/1", message: "slm dadash" }], courseImage: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2025/11/network-plus.webp", usersCount: 29, category: "network" },
    { _id: 11, title: "Github", videos: [{ videoThumbnail: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2023/12/ezgif.com-jpg-to-webp-converted-25-1.webp", courseId: 11, title: "For beginers", src: "", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.jpg", commentedAt: "2026/16/1", message: "This course is the best. Tank you!" }] }], instructorId: "6a2f98cbea59281cd2a2be82", off: 60, score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.JPG", commentedAt: "2026/2/1", message: "slm dadash" }], courseImage: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2023/12/ezgif.com-jpg-to-webp-converted-25-1.webp", usersCount: 29, category: "frontend" },
    { _id: 12, title: "Github", videos: [{ videoThumbnail: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2023/12/ezgif.com-jpg-to-webp-converted-25-1.webp", courseId: 12, title: "For beginers", src: "", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.jpg", commentedAt: "2026/16/1", message: "This course is the best. Tank you!" }] }], instructorId: "6a2f98cbea59281cd2a2be86", off: 100, score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.JPG", commentedAt: "2026/2/1", message: "slm dadash" }], courseImage: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2023/12/ezgif.com-jpg-to-webp-converted-25-1.webp", usersCount: 29, category: "frontend" },
    { _id: 13, title: "Github", videos: [{ videoThumbnail: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2023/12/ezgif.com-jpg-to-webp-converted-25-1.webp", courseId: 13, title: "For beginers", src: "", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.jpg", commentedAt: "2026/16/1", message: "This course is the best. Tank you!" }] }], instructorId: "6a2f98cbea59281cd2a2be85", off: 60, score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.JPG", commentedAt: "2026/2/1", message: "slm dadash" }], courseImage: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2023/12/ezgif.com-jpg-to-webp-converted-25-1.webp", usersCount: 29, category: "frontend" },
    { _id: 14, title: "Github", videos: [{ videoThumbnail: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2023/12/ezgif.com-jpg-to-webp-converted-25-1.webp", courseId: 14, title: "For beginers", src: "", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.jpg", commentedAt: "2026/16/1", message: "This course is the best. Tank you!" }] }], instructorId: "6a2f98cbea59281cd2a2be83", off: 65, score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.JPG", commentedAt: "2026/2/1", message: "slm dadash" }], courseImage: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2023/12/ezgif.com-jpg-to-webp-converted-25-1.webp", usersCount: 29, category: "frontend" },
    { _id: 15, title: "Github", videos: [{ videoThumbnail: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2023/12/ezgif.com-jpg-to-webp-converted-25-1.webp", courseId: 15, title: "For beginers", src: "", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.jpg", commentedAt: "2026/16/1", message: "This course is the best. Tank you!" }] }], instructorId: "6a2f98cbea59281cd2a2be83", off: 90, score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", comments: [{ userId: 1, fullName: "Danyal Lotfi", email: "danyal.titanka24@gmail.com", profile: "/images/Me.JPG", commentedAt: "2026/2/1", message: "slm dadash" }], courseImage: "https://teh-3.s3.poshtiban.com/wordpress-uploads/2023/12/ezgif.com-jpg-to-webp-converted-25-1.webp", usersCount: 29, category: "frontend" },
];


export async function GET(req: NextRequest) {

    const searchParams = req.nextUrl.searchParams;
    let to = Number(searchParams.get("to"))
    let category = searchParams.get("category")

    try {
        let newCourses: ICourse[] | undefined
        let count: number | undefined;

        await connectToDatabase();

        if(!category) {
            newCourses = await Course.find({}).lean()
        }

        if (category && category !== "all") {
            newCourses = await Course.find({ category: category }).limit(to).lean()
            count = await Course.countDocuments({category});
        } else if (category === "all") {
            newCourses = await Course.find({}).limit(to).lean()
            count = await Course.countDocuments({})
            newCourses = newCourses.slice(0, to)
        }

        return NextResponse.json({ data: newCourses, count: count }, { status: 200 })

    } catch (err) {
        return NextResponse.json({ message: `internal server error:${err}` }, { status: 500 })
    }
}