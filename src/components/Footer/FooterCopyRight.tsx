import { BiCopyright } from 'react-icons/bi';

function FooterCopyRight() {
    return (
        <div className='py-5 px-3 bg-gray-500/30 rounded-lg flex items-center gap-3'>
                <BiCopyright className='md:text-lg md:w-auto w-[20%]' />
            <p className='font-semibold md:text-sm text-xs'>
                All material and intellectual property rights of the site are reserved for Root Access.
            </p>
        </div>
    )
}

export default FooterCopyRight