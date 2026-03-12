import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Menu from "./pages/Menu";
import Contact from "./pages/Contact";
import Footer from "./Components/Footer";

function App() {

  const [search, setSearch] = useState("");

  return (
    <>
      <Navbar setSearch={setSearch} />

      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/about" element={<About />} />
        <Route path="/menu" element={<Menu search={search} />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;