import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/Homepage/Homepage";
import City from "./pages/City/City";
// import PaisPage from "./pages/PaisPage";
// import ContinentePage from "./pages/ContinentePage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/cidades" element={<City />} />
        {/* <Route path="/paises" element={<PaisPage />} />
        <Route path="/continentes" element={<ContinentePage />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
