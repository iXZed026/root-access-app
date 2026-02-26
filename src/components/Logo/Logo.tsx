import Link from "next/link"

function Logo() {
    return (
        <Link href="/" className='flex items-center md:gap-2 gap-1 italic'>
            <img
                className='md:w-16 w-10'
                src="../../images/rootAccess_logo.png"
                alt="Logo"
            />
            <h1 className='font-extrabold md:text-xl text-lg'>
                Root<span className='text-[var(--green-color)]'>Access</span>
            </h1>
        </Link>
    )
}

export default Logo