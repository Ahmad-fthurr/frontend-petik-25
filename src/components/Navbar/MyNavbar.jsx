import { Link, NavLink } from "react-router-dom";
import "./MyNavbar.css";
import { Container, Nav, Navbar } from "react-bootstrap";

const MyNavbar = () => {
  return (
    <div>
      <Navbar bg="primary" data-bs-theme="dark">
        <Container>
          <Navbar.Brand>
            <Link to={"/"}>PeTIK Blog</Link>
          </Navbar.Brand>
          <Nav className="my-auto">
            <Nav.Link>
              <NavLink to={"/"}>Home</NavLink>
            </Nav.Link>

            <Nav.Link>
              <NavLink to={"/posts"}>Features</NavLink>
            </Nav.Link>

            <Nav.Link>
              <NavLink to={"about"}>Pricing</NavLink>
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    </div>
  );
};

export default MyNavbar;
