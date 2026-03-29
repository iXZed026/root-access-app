"use client"
import Search from '@/components/Search/Search'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { BiCategory, BiFilterAlt } from 'react-icons/bi'
import { CgClose } from 'react-icons/cg'


function CoursesFilter() {

  const [openFilter, setOpenFilter] = useState<boolean>(false)

  const searchParams = useSearchParams();
  const category = searchParams.get("category");


  const categoryes = [
    { id: 1, title: "All", href: "all" },
    { id: 2, title: "Frontend", href: "frontend" },
    { id: 3, title: "Backend", href: "backend" },
    { id: 4, title: "Security", href: "security" },
    { id: 5, title: "Network", href: "network" },
  ]

  const openFilterHandler = () => {
    setOpenFilter(true)
  }

  function closeFilterHandler() {
    setOpenFilter(false)
  }

  console.log(category)


  function buildCategoryUrl(catHref: string) {
    const params = new URLSearchParams(searchParams)
    params.set("to", "3")
    params.set("category", catHref)
    return `/courses?${params.toString()}`
  }

  return (
    <>
      <div className='sm:hidden'>
        <div
          className='w-full border-1 rounded-sm py-3 fcc click text-sm gap-2'
          onClick={openFilterHandler}
        >
          <BiFilterAlt className='text-xl' />
          Filters
        </div>
      </div>

      <div className={`courses-filters ${openFilter ? "" : "sm:opacity-100  courses-filters-close"}`}>
        <CgClose
          className='mb-5 sm:hidden click cursor-pointer hover:opacity-50 transition-colors'
          onClick={closeFilterHandler}
        />
        <Search />
        <div className='mt-15'>
          <div className='flex gap-2 items-center mb-10'>
            <BiCategory className='text-3xl' />
            <h3 className='font-bold'>Category</h3>
          </div>
          <ul className='flex flex-col gap-6'>
            {categoryes.map((cat: any) => (
              <li className='text-sm' key={cat.id} onClick={closeFilterHandler}>
                <Link
                  href={buildCategoryUrl(cat.href)}
                  scroll={false}
                  className='flex items-center gap-2 click'
                >
                  <div
                    className={`w-3.5 h-3.5 rounded-xs border-1 ${category === `${cat.href}` ?
                      "bg-green-500"
                      :
                      ""}`
                    }
                  >
                    {/* GREEN CHECKBOX */}
                  </div>
                  {cat.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div >
    </>
  )
}

export default CoursesFilter