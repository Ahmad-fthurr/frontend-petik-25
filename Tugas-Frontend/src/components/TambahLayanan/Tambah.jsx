import React, { useState } from "react";
import { Form, Button, Card } from "react-bootstrap";

const TambahLayanan = ({ setTambah }) => {
  const [nama, setNama] = useState("");
  const [bimbel, setBimbel] = useState("");
  const [foto, setFoto] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nama || !bimbel || !foto) {
      return alert("Maaf Semua Data harus di isi..!!");
    }
     
    // ini buat path foto nya  
    // biar gak /images/les.jpeg di tambah data 
    // jadi langsung tembak aja nama file fotonya 
    const letakFoto = `/images/${foto}`;

    setTambah({ Nama: nama, Bimbel: bimbel, Image: letakFoto });

    setNama("");
    setBimbel("");
    setFoto("");
  };

  return (
    <Card>
      <Card.Body className="p-4">
        <h1 className="mb-4 fw-bold" style={{fontFamily:"cursive", marginBottom:"10px"}}>Tambah Data Guru Bimbel</h1>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label style={{fontFamily:"cursive", fontSize:"20px"}}>Nama Lengkap:</Form.Label>
            <Form.Control
              type="text"
              placeholder="Contoh: Miss Kokom, S.H"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              style={{ marginLeft: "5px" }}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label style={{fontFamily:"cursive", fontSize:"20px"}}>Keterangan Bimbel:</Form.Label>
            <Form.Control
              type="text"
              placeholder="Contoh: Coding lessons"
              value={bimbel}
              onChange={(e) => setBimbel(e.target.value)}
              style={{ marginTop: "10px", marginLeft: "3px" }}
            />
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label style={{fontFamily:"cursive", fontSize:"20px"}}>Foto:</Form.Label>
            <Form.Control
              type="text"
              placeholder="contoh: les.jpeg"
              value={foto}
              onChange={(e) => setFoto(e.target.value)}
              style={{ marginLeft: "5px", marginTop: "10px" }}
            />
          </Form.Group>

          <Button
            type="submit"
            className=" fw-bold py-2"
            style={{
              marginTop: "10px",
              border: "none",
              background: "#1880bdff",
              color: "white",
              width: "100px",
              height: "35px",
              fontSize: "15px",
              borderRadius: "9px",
              cursor: "pointer",
              fontFamily:"cursive",
              fontSize:"17px",
              fontWeight:"bold"
            }}
          >
            Tambah Data
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default TambahLayanan;
