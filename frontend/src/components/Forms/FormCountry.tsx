import React, { useEffect, useState } from "react";
import api from "../../services/api";
import "./Form.css";

interface Props {
  onSuccess: () => void;
}

const FormCountry: React.FC<Props> = ({ onSuccess }) => {
  const [id, setId] = useState("");
  const [nome, setNome] = useState("");
  const [populacao, setPopulacao] = useState("");
  const [idioma, setIdioma] = useState("");
  const [moeda, setMoeda] = useState("");
  const [idContinente, setIdContinente] = useState("");
  const [continentes, setContinentes] = useState<any[]>([]);

  useEffect(() => {
    api.get("/continentes").then((res) => setContinentes(res.data));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = { nome, populacao: Number(populacao), idioma, moeda, id_continente: Number(idContinente) };

    if (id) {
      await api.put(`/paises/${id}`, data);
    } else {
      await api.post("/paises", data);
    }

    setId("");
    setNome("");
    setPopulacao("");
    setIdioma("");
    setMoeda("");
    setIdContinente("");
    onSuccess();
  };

  return (
    <div className="form">
      <h2>Cadastro de País</h2>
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

        <label>Idioma Oficial</label>
        <input value={idioma} onChange={(e) => setIdioma(e.target.value)} required />

        <label>Moeda</label>
        <input value={moeda} onChange={(e) => setMoeda(e.target.value)} required />

        <label>Continente</label>
        <select
          value={idContinente}
          onChange={(e) => setIdContinente(e.target.value)}
          required
        >
          <option value="">Selecione</option>
          {continentes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nome}
            </option>
          ))}
        </select>

        <button type="submit">{id ? "Atualizar" : "Salvar"}</button>
      </form>
    </div>
  );
};

export default FormCountry;
