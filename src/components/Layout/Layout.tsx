import { IChildren } from '@/types/Chilren'
import Container from '../Container/Container'
import Navbar from '../Navbar/Navbar'
import MyProfileProvider from '@/context/MyProfileProvider'
import Footer from '../Footer/Footer'
import CartProvider from '@/context/CartProvider'


function Layout({ children }: IChildren) {
    return (
        <div>
            <MyProfileProvider>
                <CartProvider>
                    <Navbar />
                    <Container>
                        {children}
                        <Footer />
                    </Container>
                </CartProvider>
            </MyProfileProvider>
        </div>
    )
}

export default Layout