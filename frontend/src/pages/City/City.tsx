import React, { useEffect, useState } from "react";
import List from "../../components/List/List";
import api from "../../services/api";
import "./../Pages.css";

interface Cidade {
  id: number;
  nome: string;
  populacao: number;
  latitude: number;
  longitude: number;
  paisId: number;
}

interface Pais {
  id: number;
  nome: string;
}

const City: React.FC = () => {
  const [cidades, setCidades] = useState<Cidade[]>([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState<Cidade | null>(null);
  const [paises, setPaises] = useState<Pais[]>([]);
  const [paisSelecionado, setPaisSelecionado] = useState<string>("");

  const [form, setForm] = useState({
    id: "",
    nome: "",
    populacao: "",
    latitude: "",
    longitude: "",
    paisId: "",
  });

  const fetchCidades = async () => {
    setLoading(true);
    try {
      const res = await api.get<Cidade[]>("/cidades");
      setCidades(res.data);
    } catch (err) {
      console.error("Erro ao buscar as cidades:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCidades();
    api
      .get<Pais[]>("/paises")
      .then((r) => setPaises(r.data))
      .catch(() => {});
  }, []);

  const handleEdit = (item: Cidade) => {
    setEditing(item);
    setForm({
      id: String(item.id),
      nome: item.nome ?? "",
      populacao: String(item.populacao ?? ""),
      latitude: String(item.latitude ?? ""),
      longitude: String(item.longitude ?? ""),
      paisId: String(item.paisId ?? ""),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Deseja realmente excluir esta cidade?")) return;
    try {
      await api.delete(`/cidades/${id}`);
      setCidades((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      console.error("Erro ao excluir cidade:", err);
    }
  };

  const handleCadastrar = () => {
    setForm({
      id: "",
      nome: "",
      populacao: "",
      latitude: "",
      longitude: "",
      paisId: "",
    });

    setEditing({} as Cidade);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      nome: form.nome,
      populacao: Number(form.populacao || 0),
      latitude: parseFloat(form.latitude || "0"),
      longitude: parseFloat(form.longitude || "0"),
      paisId: Number(form.paisId || 0),
    };
    try {
      if (form.id) {
        await api.put(`/cidades/${form.id}`, payload);
      } else {
        await api.post("/cidades", payload);
      }
      setForm({ id: "", nome: "", populacao: "", latitude: "", longitude: "", paisId: "" });
      setEditing(null);
      fetchCidades();
    } catch (err) {
      console.error("Erro ao salvar cidade:", err);
    }
  };

  const columns = [
    { key: "id" as const, label: "ID" },
    { key: "nome" as const, label: "Nome" },
    { key: "populacao" as const, label: "População" },
    { key: "latitude" as const, label: "Latitude" },
    { key: "longitude" as const, label: "Longitude" },
    { key: "paisId" as const, label: "País" },
  ];

  const cidadesFiltradas = paisSelecionado
    ? cidades.filter((cidade) => String(cidade.paisId) === paisSelecionado)
    : cidades;

  return (
    <div className="city-page">

      {editing && (
        <div className="form card">
          <h2>{form.id ? "Editar Cidade" : "Cadastrar Cidade"}</h2>
          <form onSubmit={handleSubmit}>
            <input type="hidden" value={form.id} readOnly />

            <div className="field">
              <label>Nome</label>
              <input
                className="input"
                value={form.nome}
                onChange={(e) => setForm((s) => ({ ...s, nome: e.target.value }))}
                required
              />
            </div>

            <div className="field-row">
              <div className="field small">
                <label>População</label>
                <input
                  className="input"
                  type="number"
                  value={form.populacao}
                  onChange={(e) => setForm((s) => ({ ...s, populacao: e.target.value }))}
                />
              </div>

              <div className="field small">
                <label>Latitude</label>
                <input
                  className="input"
                  value={form.latitude}
                  onChange={(e) => setForm((s) => ({ ...s, latitude: e.target.value }))}
                />
              </div>

              <div className="field small">
                <label>Longitude</label>
                <input
                  className="input"
                  value={form.longitude}
                  onChange={(e) => setForm((s) => ({ ...s, longitude: e.target.value }))}
                />
              </div>
            </div>

            <div className="field">
              <label>País</label>
              <select
                className="input"
                value={form.paisId}
                onChange={(e) => setForm((s) => ({ ...s, paisId: e.target.value }))}
                required
              >
                <option value="">Selecione o País</option>
                {paises.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nome}
                  </option>
                ))}
              </select>
            </div>

            <div className="actions-row">
              <button type="submit" className="btn primary">
                {form.id ? "Atualizar" : "Salvar"}
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setForm({ id: "", nome: "", populacao: "", latitude: "", longitude: "", paisId: "" });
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
        <>
          <div
            className="filter-row-continent">            
            <select
              className="input"
              value={paisSelecionado}
              onChange={(e) => setPaisSelecionado(e.target.value)}
            >
              <option value="">Todos os países</option>
              {paises.map((p) => (
                <option key={p.id} value={String(p.id)}>
                  {p.nome}
                </option>
              ))}
            </select>
          </div>
        <List<Cidade>
          title="Cidades"
          data={cidadesFiltradas}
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
        </>
      )}
    </div>
  );
};

export default City;
