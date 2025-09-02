import { Container, Navbar, Nav } from "react-bootstrap";
import "../header/header.css";
export const Header = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="fixed-top">
      <Container>
        <Navbar.Brand href="#">KPRC2+</Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link href="#home">Weather</Nav.Link>
          <Nav.Link href="#about">About Us</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
};
