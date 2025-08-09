import React,{useState} from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Logo from '../../Food_Assets/assets/logo/logo.png'; 
import '../../styles/HeaderStyles.css'; // 


const Header = () => {
  const [nav,setNav] = useState();

  const changeValueOnScroll = () => {
    const scrollValue = document?.documentElement?.scrollTop;
    scrollValue > 100 ? setNav(true) : setNav(false);
  };
  window.addEventListener('scroll', changeValueOnScroll);

  return (
    <header>
    <Navbar expand="lg"
    className={`${nav === true ? "sticky" : " "}`}>
      <Container>
        <Navbar.Brand href="#home">
            <Link>
            <img src={Logo} alt="Logo" className="img-fluid" style={{width:'200px'}} />
            </Link>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav text-center" className="text-center">
          <Nav className="ms-auto gap-3">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/about">About</Nav.Link>
            <Nav.Link as={Link} to="/menu">Our Menu</Nav.Link>
            <Nav.Link as={Link} to="/shop">Shop</Nav.Link>
            <Nav.Link as={Link} to="/blog">Blog</Nav.Link>
            <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
            <Nav.Link as={Link} to="/">
                <div className="cart">
                    <i class="bi bi-bag-plus fs-5"></i>
                    <em className="rounded-top-circle">2</em>
                </div>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </header>
    

  
  );
};

export default Header;
