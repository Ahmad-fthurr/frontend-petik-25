import React, { useEffect, useState } from "react";

function Gunung() {
  const [volcanoes, setVolcanoes] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://indonesia-public-static-api.vercel.app/api/volcanoes",
        );
        const data = await response.json();
        setVolcanoes(data);
      } catch (error) {
        console.error(error.response);
      }
    };

    fetchData();
  }, []);
  return (
    <div>
      <h2>Daftar Gunung Api di Indonesia</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>N0</th>
            <th>Nama</th>
            <th>Estimasi Letusan Terakhir</th>
            <th>Tinggi (mdpl)</th>
            <th>Geolokasi</th>
          </tr>
        </thead>
        <tbody>
          {volcanoes.map((volcano, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{volcano.nama}</td>
              <td>{volcano.estimasi_letusan_terakhir}</td>
              <td>{volcano.tinggi_meter}</td>
              <td>{volcano.geolokasi}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Gunung;