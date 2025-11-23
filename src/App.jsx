import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Home from "./pages/Home.jsx";
import Sobre from "./pages/Sobre.jsx";
import Filmes from "./pages/Filmes.jsx";
import Minecraft from "./components/Filmes/Minecraft.jsx";
import Avatar from "./components/Filmes/Avatar.jsx";
import LucasNeto from "./components/Filmes/Lucas.jsx";
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/filmes" element={<Filmes />} />
          <Route path="/filmes/minecraft" element={<Minecraft />} />
          <Route path="/filmes/avatar" element={<Avatar />} />
          <Route path="/filmes/lucasNeto" element={<LucasNeto />} />
        </Routes>
        <Header />
      </BrowserRouter>
    </>
  );
}

export default App;