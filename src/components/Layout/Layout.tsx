import { IChildren } from '@/types/Chilren'
import Container from '../Container/Container'
import Navbar from '../Navbar/Navbar'
import MyProfileProvider from '@/context/MyProfileProvider'


function Layout({ children }: IChildren) {
    return (
        <div>
            <MyProfileProvider>
                <Navbar />
                <Container>
                    {children}
                </Container>
            </MyProfileProvider>
        </div>
    )
}

export default Layout