import React from "react";
import { NavLink } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";

const Footer = () => {
  return (
      <footer className="bg-primary text-white py-4 mt-5">
        <Container>
          <Row className="text-center text-md-start">
            <Col>
              {/* Kolom 1: Logo dan deskripsi */}
              <h5>PeTIK Blog</h5>
              <p>
                Pesantren Teknologi Informasi dan Komunikasi (PeTIK) adalah
                lembaga pendidikan berbasis IT yang membentuk generasi siap
                menghadapi industri digital
              </p>
            </Col>

            <Col>
              {/* Kolom 2: Navigasi */}
              <h5 className="fw-bold">Quick Links</h5>
              <ul className="list-unstyled">
                <li>
                  <NavLink
                    to={"/"}
                    className={"text-white text-decoration-none"}
                  >
                    Home
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to={"posts"}
                    className={"text-white text-decoration-none"}
                  >
                    Posts
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to={"/about"}
                    className={"text-white text-decoration-none"}
                  >
                    About
                  </NavLink>
                </li>
              </ul>
            </Col>

            <Col>
              {/* Kolom 3: Kontak */}
              <h5>Contact Us</h5>
              <p className="small">
                Jl. Mandor Basar No.54, Rangkapan Jaya, Kec. Pancoran Mas, Kota
                Depok, Jawa Barat 16434
              </p>
              <p className="small">Phone : (021) 77886691</p>
              <p className="small"> Email : info@petik.or.id</p>
            </Col>
          </Row>
        </Container>
      </footer>
 
  );
};

export default Footer;
