import React, { useState } from "react";
import api from "../../services/api";
import "./Form.css";

interface Props {
  onSuccess: () => void;
}

const FormContinent: React.FC<Props> = ({ onSuccess }) => {
  const [id, setId] = useState("");
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = { nome, descricao };

    if (id) {
      await api.put(`/continentes/${id}`, data);
    } else {
      await api.post("/continentes", data);
    }

    setId("");
    setNome("");
    setDescricao("");
    onSuccess();
  };

  return (
    <div className="form">
      <h2>Cadastro de Continente</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="hidden"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />

        <label>Nome</label>
        <input
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <label>Descrição</label>
        <input
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          required
        />

        <button type="submit">{id ? "Atualizar" : "Salvar"}</button>
      </form>
    </div>
  );
};

export default FormContinent;
