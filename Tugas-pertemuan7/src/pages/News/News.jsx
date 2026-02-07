import axios from "axios";
import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
  CardText,
  Button,
  Spinner,
} from "reactstrap";

const News = () => {
  const [gunung, setGunung] = useState([]);

  const [activeBentuk, setActiveBentuk] = useState("Semua");

  useEffect(() => {
    const fetchGunung = async () => {
      try {
        const response = await axios.get(
          "https://indonesia-public-static-api.vercel.app/api/volcanoes",
        );
        console.log(response);

        setGunung(response.data);
      } catch (error) {
        console.log("Terjadi kesalahan:", error);
      }
    };

    fetchGunung();
  }, []);

  const bentukGunung = ["Semua", ...new Set(gunung.map((item) => item.bentuk))];

  const filteredGunung =
    activeBentuk === "Semua"
      ? gunung
      : gunung.filter((item) => item.bentuk === activeBentuk);

  return (
    <Container className="mt-4">
      <Navbar gambar={"/images/logo-IC-250px.png"} />

      <h3 className="mb-3">Daftar Gunung di Indonesia</h3>

      {/* ===== Filter ===== */}

      {bentukGunung.map((bentuk, index) => (
        <Button
          style={{
            margin: "5px",
            cursor: "pointer",
            padding: "7px",
            border:"1px solid black",
            borderRadius: "5px",
          }}
          key={index}
          color={
            activeBentuk?.bentuk == bentuk.bentuk ? "primary" : "secondary"
          }
          onClick={() => setActiveBentuk(bentuk)}
        >
          {bentuk}
        </Button>
      ))}

      {/* ===== Card Gunung ===== */}
      <Row>
        {filteredGunung.map((item, index) => (
          <Col md="4" sm="6" xs="12" className="mb-4" key={index}>
            <Card className="h-100 shadow-sm">
              <CardBody>
                <h2>Nama Gunung:{item.nama}</h2>
                <CardText>
                  <strong>Bentuk:</strong> {item.bentuk}
                </CardText>
                <CardText>
                  <strong>Tinggi:</strong> {item.tinggi_meter}
                </CardText>
                <CardText>
                  <strong>Lokasi:</strong> {item.geolokasi}
                </CardText>

                <CardText>
                  <strong>
                    Letusan Terakhir:{item.estimasi_letusan_terakhir}
                  </strong>
                </CardText>
              </CardBody>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default News;
