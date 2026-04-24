import ProfileHumb from '@/components/ProfileHumb'
import ProfileLinks from '@/components/ProfileLinks/ProfileLinks'
import { IChildren } from '@/types/Chilren'

function layout({ children }: IChildren) {

    return (
        <>
            <ProfileHumb />
            <div className="overflow-hidden">
                <div className='page-animation md:py-6 py-4  grid grid-cols-12  gap-3'>
                    <div className='profile-link'>
                        <h3
                            className='
                            text-xs 
                            font-semibold 
                            text-[var(--lightBlack-color)] 
                            dark:text-[var(--lightWhite-color)] 
                            mb-3'
                        >
                            Quick access
                        </h3>
                        <ProfileLinks />
                    </div>
                    {children}
                </div>
            </div>
        </>
    )
}

export default layout