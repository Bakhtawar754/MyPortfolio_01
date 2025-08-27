import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Footer from "./components/footer"
import Home from "./pages/home";
import About from "./pages/about";
import Projects from "./pages/project";
import Contact from "./pages/contact";
import "./index.css";

export default function App() {
  return (
<>
   <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/project" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
</>
  );
}
