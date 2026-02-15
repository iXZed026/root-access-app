import { IChildren } from '@/types/Chilren'
import Container from '../Container/Container'


function Layout({ children }: IChildren) {
    return (
        <div>
            <Container>
                {children}
            </Container>
        </div>
    )
}

export default Layout