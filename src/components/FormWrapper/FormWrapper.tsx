"use client"
import { usePathname } from 'next/navigation';
import Logo from '../Logo/Logo'
import LoginForm from './LoginForm'
import RegisterForm from './RegisterForm';
import { IChildren } from '@/types/Chilren';


function FormWrapper({ children }: IChildren) {

    const path = usePathname();

    return (
        <div className='max-h-[100vh] fcs'>
            <div className='flex flex-col justify-start'>
                <div className='py-10 fcc'>
                    <Logo />
                </div>
                <div className='relative text-center fcc flex-col'>
                    <div className=' w-87 h-25 bg-[var(--green-color)] rounded-xl'>
                        {/*Green Box*/}
                    </div>
                    {children}
                </div>
            </div>
        </div>
    )
}

export default FormWrapper