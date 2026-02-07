import { Button, Card, Col, Container, Row } from "react-bootstrap";
import Footer from "../../components/Footer/Footer";
import MyNavbar from "../../components/Navbar/MyNavbar";
import React from "react";
import hero_img from "../../assets/news.svg";

const Home = () => {
  const categories = ["Teknologi", "Otomotif", "Fashion", "Sport"];

  return (
    <div className="d-flex flex-column min-vh-100">
      <MyNavbar />
      <div className="bg-primary text-light py-5 flex-fill d-flex align-items-center">
        <Container className="flex-fill d-flex align-items-center">
          <Row className="w-100 align-items-center ">
            {/* kiri Hero: Teks dan CTA */}
            <Col md="6" className="mb-4 mb-md-0">
              <h1>Selamat Datang di PeTIK Blog</h1>
              <p>
                Pesantren Teknologi Informasi dan Komunikasi (PeTIK) adalah
                lembaga pendidikan yang fokus pada pengembangan keterampilan IT,
                lembaga khususnya Web development, Mobile Development dan
                Jaringan.
              </p>
              <p>
                Bergabunglah dengan kami dan tingkatkan keahlian mu di dunia
                digital bersama mentor dan praktisi industri
              </p>

              <Button variant="light" size="lg" href="/posts" className="">
                Pelajari lebih lanjut
              </Button>
            </Col>
            {/* Kanan Hero: gambar */}
            <Col md="6">
              <img src={hero_img} className="img-fluid" />
            </Col>
          </Row>
        </Container>
      </div>

      {/* popular Categories section */}
      <Container className="my-5">
        <Row className="text-center mb-5">
          <Col>
            <h2 className="fw-bold">Kategori Terpopuler</h2>
            <p className="text-muted">Eksplor kategori yang menarik</p>{" "}
          </Col>
        </Row>
        <Row className="g-4 justify-content-center">
          {categories.map((category, index) => (
            <Col md={4} key={index}>
              <Card className="text-center shadow-sm category-card">
                <Card.Body>
                  <Card.Title className="fw-bold">{category}</Card.Title>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
      <Footer />
    </div>
  );
};

export default Home;
