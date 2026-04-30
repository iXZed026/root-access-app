import { ICoursesInfo } from "@/app/api/courses/info/route";
import { BiBox, BiUser } from "react-icons/bi";
import { GiTeacher } from "react-icons/gi";


async function CoursesInfo() {

  let coursesInfo

  try {
    const res = await fetch(`http://localhost:3000/api/courses/info`);
    const data = await res.json()

    if (res.status === 200) {
      coursesInfo = data.data;
    }

  }
  catch (err) {
    console.error("Failed to fetch /courses/info: ", err)
  }

  return (
    <div className="relative md:min-h-100 min-h-90">
      <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 bg-[var(--green-color)] md:py-23 py-20 rounded-xl">
        {/** GREEN-BOX */}
      </div>
      <div className='absolute top-1/2 left-1/2 -translate-1/2 -translate-y-1/2 bg-[#242424] text-white dark:bg-[var(--dark-bg2)] md:py-17 py-5 w-[97%] mx-auto rounded-xl'>
        <div className='text-center md:mb-15 mb-10'>
          <h1 className='md:text-4xl text-xl font-bold'>All Courses</h1>
        </div>
        <div className='fsc md:w-[60%] w-[85%] mx-auto'>
          <div className='md:flex text-center gap-2'>
            <div className='rounded-lg bg-gray-500/30 p-3 fcc'>
              <BiUser className='text-2xl text-gray-300' />
            </div>
            <div>
              <div className='font-semibold text-sm mb-1'>{coursesInfo.usersCount}</div>
              <div className='text-sm '>Users</div>
            </div>
          </div>
          <div className='md:flex text-center gap-2'>
            <div className='rounded-lg bg-gray-500/30 p-3 fcc'>
              <BiBox className='text-2xl text-gray-300' />
            </div>
            <div>
              <div className='font-semibold text-sm mb-1'>{coursesInfo.coursesCount}</div>
              <div className='text-sm '>Courses</div>
            </div>
          </div>
          <div className='md:flex text-center gap-2'>
            <div className='rounded-lg bg-gray-500/30 p-3 fcc'>
              <GiTeacher className='text-2xl text-gray-300' />
            </div>
            <div>
              <div className='font-semibold text-sm mb-1'>{coursesInfo.instructorsCount}</div>
              <div className='text-sm '>instructor</div>
            </div>
          </div>
        </div>
      </div>
    </div>

  )
}

export default CoursesInfo