import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar";
import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import Search from "./pages/Search";
import GlobalStyle from "./styles/globalStyles";



function App() {
  return (
    <Router>
      <GlobalStyle />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/search" element={<Search />} />
      </Routes>
    </Router>
  );
}

export default App;