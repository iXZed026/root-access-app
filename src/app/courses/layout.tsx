import { IChildren } from '@/types/Chilren'
import CoursesFilter from '@/components/CoursesPage/CoursesFilter/CoursesFilter'
import CoursesInfo from '@/components/CoursesPage/CoursesInfo/CoursesInfo'


function layout({ children }: IChildren) {

    return (
        <div>
            <div>
                <CoursesInfo />
            </div>
            <div className='lg:flex gap-4'>
                <div className='lg:w-200 w-full mb-10'>
                    <CoursesFilter />
                </div>
                {children}
            </div>
        </div>
    )
}

export default layout