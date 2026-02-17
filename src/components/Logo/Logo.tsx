import Link from "next/link"

function Logo() {
    return (
        <Link href="/" className='fcc gap-2 italic'>
            <img
                className='w-16'
                src="../../images/rootAccess_logo.png"
                alt="Logo"
            />
            <h1 className='font-extrabold text-xl'>Root<span className='text-[var(--green-color)]'>Access</span></h1>
        </Link>
    )
}

export default Logo