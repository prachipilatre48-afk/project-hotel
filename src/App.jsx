
import { Routes, Route } from "react-router-dom";
import Navbar from "./assets/components/navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Hotel from "./pages/Hotel";
import About from "./assets/components/about";
import Experience from "./assets/components/experience";
import Footer from "./assets/components/footer";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/hotel" element={<Hotel />} />
        <Route path="/about" element={<About />} />
        <Route path="/experience" element={<Experience />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
