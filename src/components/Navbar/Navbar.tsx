import NavLinks from './NavLinks'
import Link from 'next/link'
import Container from '../Container/Container'
import Logo from '../Logo/Logo'
import ChangeTheme from '../ChangeTheme/ChangeTheme'


function Navbar() {

    return (
        <header
            className='header-utilites fcc'>
            <Container>
                <div className='fsc'>
                    <div className='fsc gap-11'>
                        <Logo />
                        <NavLinks />
                    </div>
                    <div className='fcc gap-4'>
                        <ChangeTheme />
                        <Link
                            href="/login"
                            className='button button-green-border'
                        >
                            Login | Signup
                        </Link>
                    </div>
                </div>
            </Container>
        </header>
    )
}

export default Navbar