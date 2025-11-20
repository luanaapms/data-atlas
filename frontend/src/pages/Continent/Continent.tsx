import React, { useEffect, useState } from "react";
import List from "../../components/List/List";
import api from "../../services/api";
import "./../Pages.css";

interface Continente {
  id: number;
  nome: string;
  descricao?: string | null;
}

const Continent: React.FC = () => {
  const [continentes, setContinentes] = useState<Continente[]>([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState<Continente | null>(null);

  const [form, setForm] = useState({
    id: "",
    nome: "",
    descricao: "",
  });

  const fetchContinentes = async () => {
    setLoading(true);
    try {
      const res = await api.get<Continente[]>("/continentes");
      setContinentes(res.data);
    } catch (err) {
      console.error("Erro ao buscar continentes:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContinentes();
  }, []);

  const handleEdit = (item: Continente) => {
    setEditing(item);
    setForm({
      id: String(item.id),
      nome: item.nome ?? "",
      descricao: item.descricao ?? "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Deseja realmente excluir este continente?")) return;
    try {
      await api.delete(`/continentes/${id}`);
      setContinentes((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      console.error("Erro ao excluir continente:", err);
    }
  };
  
  const handleCadastrar = () => {
    setForm({
      id: "",
      nome: "",
      descricao: "",
    });

    setEditing({} as Continente);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      nome: form.nome,
      descricao: form.descricao || undefined,
    };
    try {
      if (form.id) {
        await api.put(`/continentes/${form.id}`, payload);
      } else {
        await api.post("/continentes", payload);
      }
      setForm({ id: "", nome: "", descricao: "" });
      setEditing(null);
      fetchContinentes();
    } catch (err) {
      console.error("Erro ao salvar continente:", err);
    }
  };

  const columns = [
    { key: "id" as const, label: "ID" },
    { key: "nome" as const, label: "Nome" },
    { key: "descricao" as const, label: "Descrição" },
  ];

  return (
    <div className="continent-page">
      {editing && (
        <div className="form card">
          <h2>{form.id ? "Editar Continente" : "Cadastrar Continente"}</h2>
          <form onSubmit={handleSubmit}>
            <input type="hidden" value={form.id} readOnly />

            <div className="field">
              <label>Nome</label>
              <input
                className="input"
                placeholder="Nome"
                value={form.nome}
                onChange={(e) => setForm((s) => ({ ...s, nome: e.target.value }))}
                required
              />
            </div>

            <div className="field">
              <label>Descrição (opcional)</label>
              <input
                className="input"
                placeholder="Descrição"
                value={form.descricao}
                onChange={(e) => setForm((s) => ({ ...s, descricao: e.target.value }))}
              />
            </div>

            <div className="actions-row">
              <button type="submit" className="btn primary">
                {form.id ? "Atualizar" : "Salvar"}
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setForm({ id: "", nome: "", descricao: "" });
                  setEditing(null);
                }}
              >
                Fechar
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <p>Carregando...</p>
      ) : (
        <List<Continente>
          title="Continentes"
          data={continentes}
          columns={columns}
          onEdit={handleEdit}
          onDelete={handleDelete}
          filterKey="nome"
          itemsPerPage={10}
          extraButton={   
            <button className="btn primary" onClick={handleCadastrar}>
              <i className="bi bi-plus-circle-fill"></i>
            </button>
          }
        />
      )}
    </div>
  );
};

export default Continent;
