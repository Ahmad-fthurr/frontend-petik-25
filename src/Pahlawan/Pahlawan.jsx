import React, { useEffect, useState } from "react";

const Pahlawan = () => {
  const [pahlawan, setPahlawan] = useState([]);

  useEffect(() => {
    const fetchPahlawan = async () => {
      try {
        const response = await fetch(
          "https://indonesia-public-static-api.vercel.app/api/heroes",
        );
        const data = await response.json();
        setPahlawan(data);
      } catch (error) {
        console.log(error.response);
      }
    };
    fetchPahlawan();
  });

  return (
    <div>
      <h2>Pahlawan Indonesia</h2>
      <div>
        <table border={1} cellPadding={8}>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama </th>
              <th>Tanggal lahir</th>
              <th>Mati</th>
              <th>Deskripsi</th>
              <th>Tahun Kenaikan</th>
            </tr>
          </thead>
          <tbody>
            {pahlawan.map((pahlawan, index) => (
              <tr>
                <td>{index + 1}</td>
                <td>{pahlawan.name}</td>
                <td>{pahlawan.birth_year}</td>
                <td>{pahlawan.death_year}</td>
                <td>{pahlawan.description}</td>
                <td>{pahlawan.ascension_year}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Pahlawan;
