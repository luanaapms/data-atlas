import React, { useEffect, useState } from "react";
import api from "../../services/api";
import "./Form.css";

interface Props {
  onSuccess: () => void;
}

const FormCity: React.FC<Props> = ({ onSuccess }) => {
  const [id, setId] = useState("");
  const [nome, setNome] = useState("");
  const [populacao, setPopulacao] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [idPais, setIdPais] = useState("");
  const [paises, setPaises] = useState<any[]>([]);

  useEffect(() => {
    api.get("/paises").then((res) => setPaises(res.data));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = {
      nome,
      populacao: Number(populacao),
      latitude: parseFloat(latitude),
      longitude: parseFloat(longitude),
      id_pais: Number(idPais),
    };

    if (id) {
      await api.put(`/cidades/${id}`, data);
    } else {
      await api.post("/cidades", data);
    }

    setId("");
    setNome("");
    setPopulacao("");
    setLatitude("");
    setLongitude("");
    setIdPais("");
    onSuccess();
  };

  return (
    <div className="form">
      <h2>Cadastro de Cidade</h2>
      <form onSubmit={handleSubmit}>
        <input type="hidden" value={id} onChange={(e) => setId(e.target.value)} />

        <label>Nome</label>
        <input value={nome} onChange={(e) => setNome(e.target.value)} required />

        <label>População</label>
        <input
          type="number"
          value={populacao}
          onChange={(e) => setPopulacao(e.target.value)}
          required
        />

        <label>Latitude</label>
        <input value={latitude} onChange={(e) => setLatitude(e.target.value)} required />

        <label>Longitude</label>
        <input value={longitude} onChange={(e) => setLongitude(e.target.value)} required />

        <label>País</label>
        <select
          value={idPais}
          onChange={(e) => setIdPais(e.target.value)}
          required
        >
          <option value="">Selecione</option>
          {paises.map((p) => (
            <option key={p.id} value={p.id}>
              {p.nome}
            </option>
          ))}
        </select>

        <button type="submit">{id ? "Atualizar" : "Salvar"}</button>
      </form>
    </div>
  );
};

export default FormCity;
