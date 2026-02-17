import { IChildren } from '@/types/Chilren'
import Container from '../Container/Container'
import Navbar from '../Navbar/Navbar'


function Layout({ children }: IChildren) {
    return (
        <div>
            <Navbar />
            <Container>
                {children}
            </Container>
        </div>
    )
}

export default Layout