import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Cantor from "./pages/Cantor.jsx";
import Album from "./pages/Album.jsx";
import NavBar from "./components/NavBar.jsx";
import Footer from "./components/Footer.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/cantor/:id" element={<Cantor />} />
        <Route path="/album/:id" element={<Album />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  </StrictMode>
);
