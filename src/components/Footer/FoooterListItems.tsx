import { BsInstagram, BsLinkedin, BsTelegram } from 'react-icons/bs'
import Link from 'next/link';

interface ILink {
    id: number | string,
    title: string,
    href?: string
}

function FoooterListItems() {

    const listItem = [
        [
            { id: 1, title: "Home", href: "/" },
            { id: 2, title: "Courses", href: "/courses" },
            { id: 3, title: "About", href: "/about" },
        ],
        [
            { id: 1, title: "Frontend" },
            { id: 2, title: "Backend" },
            { id: 3, title: "Network" },
            { id: 4, title: "Security" },
        ],
        [
            { id: 1, title: "Telegram" },
            { id: 2, title: "Email" },
            { id: 3, title: "Social Networks" },
        ],
    ]

    return (
        <>
            <div className="lg:col-span-4 md:col-span-6 col-span-12 grid grid-cols-12">
                <div className='col-span-6 text-sm'>
                    <h2 className='footer-title'>Links</h2>
                    <ul>
                        {listItem[0].map((list: ILink) => (
                            <li key={list.id}>
                                <span>-</span>
                                {list.href && (
                                    <Link href={list.href}>{list.title}</Link>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className='col-span-6 text-sm'>
                    <h2 className='footer-title'>Category</h2>
                    <ul>
                        {listItem[1].map(list => (
                            <li key={list.id}>
                                <span>-</span>
                                {list.title}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="lg:col-span-4 md:col-span-6 col-span-12 grid grid-cols-12">
                <div className='col-span-6 text-sm'>
                    <h2 className='footer-title'>Contact Us</h2>
                    <ul>
                        {listItem[2].map(list => (
                            <li key={list.id}>
                                <span>-</span>
                                {list.title}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className='col-span-6 text-xs'>
                    <h2 className='footer-title'>_______</h2>
                    <ul>
                        <li>
                            <span>-</span>
                            @ixzed026
                        </li>
                        <li>
                            <span>-</span>
                            <a
                                href='mailto:danyal.titanka24@gmail.com'
                            >
                                danyal.titanka24@gmail.com
                            </a>
                        </li>
                        <li className='fsc'>
                            <a
                                className='footer-social-network '
                                href=''
                            >
                                <BsLinkedin className='text-xl text-blue-400' />
                            </a>
                            <a
                                className='footer-social-network'
                                href=''
                            >
                                <BsInstagram className='text-xl text-pink-500' />
                            </a>
                            <a
                                className='footer-social-network'
                                href=''
                            >
                                <BsTelegram className='text-xl text-blue-500' />
                            </a>
                        </li>
                    </ul>
                </div>
            </div></>
    )
}

export default FoooterListItems