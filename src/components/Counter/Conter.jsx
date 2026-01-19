import { useState } from "react";

const Button = () => {
  const [nambah, setNambah] = useState(0);
  return (
    <div>
      <p>{nambah}</p>
      <button
        onClick={() => setNambah(nambah + 1)}
        style={{ backgroundColor: "green", color: "white", marginRight: "3px", borderRadius:"5px" }}
      >
        Tambah
      </button>
      <button
        onClick={() => setNambah(nambah - 1)}
        style={{ backgroundColor: "red", color: "white" , borderRadius:"5px"}}
      >
        Kurang
      </button>
    </div>
  );
};

export default Button;
