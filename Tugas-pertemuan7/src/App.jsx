import "./App.css";

import Profile from "./pages/Profile/Profile";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Errorpage from "./components/ErrorPage/Errorpage";
import { Route, Routes } from "react-router-dom";
import News from "./pages/News/News";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/about" element={<About />} />
        <Route path="/news" element={<News />} />
        <Route path="*" element={<Errorpage />} />
      </Routes>
    </>
  );
}

export default App;
