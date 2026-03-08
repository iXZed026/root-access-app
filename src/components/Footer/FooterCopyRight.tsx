import { BiCopyright } from 'react-icons/bi';

function FooterCopyRight() {
    return (
        <div className='py-5 px-3 bg-gray-500/30 rounded-lg text-justify '>
            <p className='font-semibold text-sm flex items-center gap-1'>
                <BiCopyright className='text-lg' />
                All material and intellectual property rights of the site are reserved for Root Access.
            </p>
        </div>
    )
}

export default FooterCopyRight