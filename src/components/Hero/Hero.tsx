import Image from 'next/image'
import Facilities from './Facilities'
import Search from '../Search/Search'


function Hero() {

    return (
        <div className='
            lg:min-h-[calc(100vh-88px)]  
            fsc 
            lg:flex-row 
            flex-col-reverse 
            lg:gap-0 
            gap-10 
            select-none 
            overflow'
        >
            <div className='lg:min-h-[calc(100vh-88px)] hero-text'>
                <div className='xl:w-[500px] lg:w-[440px] sm:w-[500px] w-[350px] '>
                    <div className='text-center lg:text-left'>
                        <h1
                            className='font-bold xl:text-4xl md:text-3xl text-2xl leading-normal mb-3'
                        >
                            Start your
                            <span className='text-[var(--green-color)] font-extrabold'> IT </span>
                            journey today and build your career path!
                        </h1>
                        <h4
                            className='
                                leading-loose
                                md:tex-md 
                                text-sm 
                                text-[var(--lightBlack-color)]
                                dark:text-[var(--lightWhite-color)]'
                        >
                            With Root Access' project-based training, we'll guide you from beginner to job-ready. Master IT skills efficiently and launch your tech career.
                        </h4>
                    </div>
                </div>
                <Search route={`/courses`}/>
                <Facilities />
            </div>
            <div className='
                    lg:col-span-6 
                    md:col-span-12 
                    flex justify-end 
                    items-center 
                    lg:min-h-[calc(100vh-88px)] 
                    hero-image'>
                <Image
                    className='lg:p-0 p-12'
                    src="/images/hero-young1.png"
                    alt='icon'
                    width={550}
                    height={550}
                    priority
                />
            </div>
        </div>
    )
}

export default Hero