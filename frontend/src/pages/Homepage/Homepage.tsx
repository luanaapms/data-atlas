import { useNavigate } from "react-router-dom";
import "./HomePage.css";
import CardMenu from "../../components/CardMenu/CardMenu";
import mapa from "../../assets/map.svg";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-left">
        <img src={mapa} alt="Mapa" className="mapa" />
      </div>

      <div className="home-right">
        <h1>Data Atlas</h1>
        <p>Explore e gerencie informações de continentes, países e cidades.</p>

        <div className="card-container">
          <CardMenu title="Continentes" onClick={() => navigate("/continentes")} />
          <CardMenu title="Países" onClick={() => navigate("/paises")} />
          <CardMenu title="Cidades" onClick={() => navigate("/cidades")} />
        </div>
      </div>
    </div>
  );
}

export default HomePage;
