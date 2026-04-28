import { IChildren } from '@/types/Chilren'
import Container from '../Container/Container'
import Navbar from '../Navbar/Navbar'
import MyProfileProvider from '@/context/MyProfileProvider'
import Footer from '../Footer/Footer'
import CartProvider from '@/context/CartProvider'
import MyCoursesProvider from '@/context/MyCoursesProvider'


function Layout({ children }: IChildren) {
    return (
        <div>
            <MyProfileProvider>
                <CartProvider>
                    <MyCoursesProvider>
                        <Navbar />
                        <Container>
                            {children}
                            <Footer />
                        </Container>
                    </MyCoursesProvider>
                </CartProvider>
            </MyProfileProvider>
        </div>
    )
}

export default Layout