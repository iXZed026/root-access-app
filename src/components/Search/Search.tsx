"use client"
import { ICourse } from "@/app/api/courses/route";
import useInput from "@/hooks/useInput";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { BiRightArrowAlt, BiSolidRightArrowSquare } from "react-icons/bi";
import { BsEyeFill, BsEyeglasses } from "react-icons/bs";
import { GoArrowDownLeft, GoArrowDownRight, GoArrowRight } from "react-icons/go";
import { VscSearch } from "react-icons/vsc";

interface ISearchProps {
    items?: string,
    route: string
}

function Search({ items, route }: ISearchProps) {

    const [text, textAttributeBinding, clearText] = useInput("")
    const [courses, setCourses] = useState<ICourse[] | []>([])

    const router = useRouter();

    async function fetchSearchAPI() {
        if (text.trim().length > 0) {
            try {
                const res = await fetch(`http://localhost:3000/api/search`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(text)
                })
                console.log(res.status)
                const data = await res.json();

                if (res.status === 200) {
                    setCourses(data.data)
                }

            } catch (err) {
                console.error("Failed to fetch /api/search ", err)
            }
        } else {
            setCourses([])
        }

    }

    function keyboardSearchingHandler() {
        fetchSearchAPI();
    }

    function submitedSearchForm(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        if (courses.length <= 0) return;
        router.push(`/courses/${courses[0]._id}`)
    }

    return (
        <div className="relative">
            <form action="" className='w-full' onSubmit={submitedSearchForm}>
                <div className='
                fcc 
                relative 
                background2
                min-h-10 
                border-1 
                border-gray-600/30
                rounded-md
            '>
                    <input
                        className='w-full outline-0 p-3.5'
                        type="text"
                        placeholder='Search for a course...'
                        {...textAttributeBinding}
                        onKeyUp={keyboardSearchingHandler}
                    />
                    <button className='
                        click 
                        border-1 
                        border-gray-700/30 
                        bg-[var(--green-color)] 
                        absolute 
                        right-0 
                        w-12 
                        h-full 
                        fcc 
                        cursor-pointer 
                        rounded-r-md 
                        hover:opacity-75 
                        transition-all
                '>
                        <VscSearch className='size-5' />
                    </button>
                </div>
            </form>
            <div className="
                w-full 
                background1 
                absolute top-13
                left-0 
                rounded-md 
                flex 
                flex-col z-50
                border-1
                dark:border-white/20
                border-black/20
                "
            >
                {courses.length > 0 ? (
                    <div>
                        {
                            courses.map((item: ICourse) => (
                                <Link className="
                                    w-full 
                                    py-3.5 
                                    px-5 
                                    border-b-1
                                    border-black/10 
                                    dark:border-white/10
                                    hover:bg-gray-950/10 
                                    hover:text-[var(--green-color)]
                                    dark:hover:bg-white/10 
                                    transition-all text-sm
                                    fsc
                                    font-semibold
                            "
                                    key={item._id} href={`${route}/${item._id}`}>
                                    {item.title}
                                    <GoArrowRight className="text-lg" />
                                </Link>
                            ))
                        }
                    </div>

                ) : (
                    <>
                        {text.trim().length > 0 && (
                            <h2 className="
                            w-full 
                            py-5
                            text-sm
                            text-center
                        "
                            >
                                No course Found!
                            </h2>
                        )}
                    </>
                )}

            </div>

        </div>
    )
}

export default Search