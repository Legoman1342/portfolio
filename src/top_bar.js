import {Container, Navbar, Nav} from "react-bootstrap";

export default function TopBar() {
    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container>
                <Navbar.Brand href="/">Lex Johnson</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link href='./'>About Me</Nav.Link>
                        <Nav.Link href='./programming'>Programming Projects</Nav.Link>
                        <Nav.Link href='./music'>Music Projects</Nav.Link>
                        <Nav.Link href='./contact'>Contact</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}