import { IChildren } from '@/types/Chilren'
import Container from '../Container/Container'
import Navbar from '../Navbar/Navbar'
import MyProfileProvider from '@/context/MyProfileProvider'
import Footer from '../Footer/Footer'


function Layout({ children }: IChildren) {
    return (
        <div>
            <MyProfileProvider>
                <Navbar />
                <Container>
                    {children}
                    <Footer />
                </Container>
            </MyProfileProvider>
        </div>
    )
}

export default Layout