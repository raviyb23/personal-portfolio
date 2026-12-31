import Container from '../components/common/Container';
import Footer from '../components/Footer/Footer';
import Header from '../components/Header/Header';

// Application shell shared by every route.
function AppLayout({ children }) {
    return (
        <Container>
            <Header />
            <main>{children}</main>
            <Footer />
        </Container>
    );
}

export default AppLayout;
