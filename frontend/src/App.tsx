import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import HomePage from "./pages/Homepage/Homepage";
import City from "./pages/City/City";
import Country from "./pages/Country/Country";
import Continent from "./pages/Continent/Continent";
import Sidebar from "./components/SideBar/Sidebar";
import MapPage from "./pages/Map/Map";

function App() {
  return (
    <Router>
      <div className="app-root">
        <Sidebar />
        <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cidades" element={<City />} />
          <Route path="/paises" element={<Country />} />
          <Route path="/continentes" element={<Continent />} />
          <Route path="/mapa" element={<MapPage />} />
        </Routes>
      </main>
    </div>
    </Router >
  );
}

export default App;
