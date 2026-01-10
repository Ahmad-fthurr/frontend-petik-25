import "./Navbar.css"

const Navbar = ({gambar}) => {
  return (
    <header className="bungkus">
    <nav className="navbar">
        <div className="awal">
        <img src = {gambar} />
          <h2 className="judul">MAN Insan Cendikia Sambas</h2>
        </div>
           <div>
                <ul>
                    <li> <a href="">Beranda</a> </li>
                    <li> <a href="">Profile</a> </li>
                    <li> <a href="">Login</a>
                    </li>
                </ul>
            </div>
       </nav>
    </header>
  );
};

export default Navbar;
