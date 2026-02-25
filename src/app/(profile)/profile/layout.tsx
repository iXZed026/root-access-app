import ProfileLinks from '@/components/ProfileLinks/ProfileLinks'
import { IChildren } from '@/types/Chilren'

function layout({ children }: IChildren) {

    return (
        <div className='md:p-6 p-4 grid grid-cols-11  gap-3'>
            <div className='profile-link'>
                <h3
                    className='text-xs font-semibold text-[var(--lightBlack-color)] dark:text-[var(--lightWhite-color)] mb-3'>
                    Quick access
                </h3>
                <ProfileLinks />
            </div>
            {children}
        </div>
    )
}

export default layout