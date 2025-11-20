import React, { useEffect, useState } from "react";
import List from "../../components/List/List";
import api from "../../services/api";
import { getCountryFlag } from "../../services/apiBandeira";
import { fetchCurrencyByCountry } from "../../services/apiMoeda";
import "./../Pages.css";

interface Pais {
  id: number;
  nome: string;
  populacao: number;
  idiomaOficial: string;
  moeda: string;
  continenteId: number;
}

interface PaisComBandeira extends Pais {
  bandeira?: string | null;
}

interface Continente {
  id: number;
  nome: string;
}

const Country: React.FC = () => {
  const [paises, setPaises] = useState<PaisComBandeira[]>([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState<PaisComBandeira | null>(null);
  const [continentes, setContinentes] = useState<Continente[]>([]);
  const [continenteSelecionado, setContinenteSelecionado] = useState<string>("");

  const [form, setForm] = useState({
    id: "",
    nome: "",
    populacao: "",
    idiomaOficial: "",
    moeda: "",
    continenteId: "",
  });

  const fetchPaises = async () => {
    setLoading(true);
    try {
      const res = await api.get<Pais[]>("/paises");
      const enriched = await Promise.all(
        res.data.map(async (p) => {
          const [flag, moeda] = await Promise.all([
            getCountryFlag(p.nome),
            fetchCurrencyByCountry(p.nome),
          ]);
          return { ...p, bandeira: flag, moeda: moeda ?? p.moeda };
        })
      );

      setPaises(enriched);
    } catch (err) {
      console.error("Erro ao buscar países:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPaises();

    api
      .get<Continente[]>("/continentes")
      .then((r) => setContinentes(r.data))
      .catch(() => {});
  }, []);

  const handleEdit = (item: PaisComBandeira) => {
    setEditing(item);
    setForm({
      id: String(item.id),
      nome: item.nome,
      populacao: String(item.populacao),
      idiomaOficial: item.idiomaOficial,
      moeda: item.moeda,
      continenteId: String(item.continenteId),
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Deseja realmente excluir este país?")) return;

    try {
      await api.delete(`/paises/${id}`);
      fetchPaises();
    } catch (err) {
      console.error("Erro ao excluir país:", err);
    }
  };

  const handleCadastrar = () => {
    setForm({
      id: "",
      nome: "",
      populacao: "",
      idiomaOficial: "",
      moeda: "",
      continenteId: "",
    });

    setEditing({} as PaisComBandeira);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      nome: form.nome,
      populacao: Number(form.populacao),
      idiomaOficial: form.idiomaOficial,
      moeda: form.moeda,
      continenteId: Number(form.continenteId),
    };

    try {
      if (form.id) {
        await api.put(`/paises/${form.id}`, payload);
      } else {
        await api.post("/paises", payload);
      }

      fetchPaises();
      setEditing(null);

      setForm({
        id: "",
        nome: "",
        populacao: "",
        idiomaOficial: "",
        moeda: "",
        continenteId: "",
      });
    } catch (err) {
      console.error("Erro ao salvar país:", err);
    }
  };

  const columns = [
    { key: "bandeira" as const, label: "Bandeira" },
    { key: "id" as const, label: "ID" },
    { key: "nome" as const, label: "Nome" },
    { key: "populacao" as const, label: "População" },
    { key: "idiomaOficial" as const, label: "Idioma" },
    { key: "moeda" as const, label: "Moeda" },
    { key: "continenteId" as const, label: "Continente" },
  ];

  const paisesFiltrados = continenteSelecionado
    ? paises.filter((p) => String(p.continenteId) === continenteSelecionado)
    : paises;

  return (
    <div className="country-page">
      {editing && (
        <div className="form card">
          <h2>{form.id ? "Editar País" : "Cadastrar País"}</h2>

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
                <label>Idioma Oficial</label>
                <input
                  className="input"
                  value={form.idiomaOficial}
                  onChange={(e) => setForm((s) => ({ ...s, idiomaOficial: e.target.value }))}
                />
              </div>

              <div className="field small">
                <label>Moeda</label>
                <input
                  className="input"
                  value={form.moeda}
                  onChange={(e) => setForm((s) => ({ ...s, moeda: e.target.value }))}
                />
              </div>
            </div>

            <div className="field">
              <label>Continente</label>
              <select
                className="input"
                value={form.continenteId}
                onChange={(e) => setForm((s) => ({ ...s, continenteId: e.target.value }))}
                required
              >
                <option value="">Selecione o Continente</option>
                {continentes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nome}
                  </option>
                ))}
              </select>
            </div>

            <div className="actions-row">
              <button type="submit" className="btn primary">
                {form.id ? "Atualizar" : "Salvar"}
              </button>

              <button type="button" className="btn" onClick={() => setEditing(null)}>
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
          <div className="filter-row-continent">
            <select
              className="input"
              value={continenteSelecionado}
              onChange={(e) => setContinenteSelecionado(e.target.value)}
            >
              <option value="">Todos os continentes</option>
              {continentes.map((c) => (
                <option key={c.id} value={String(c.id)}>
                  {c.nome}
                </option>
              ))}
            </select>
          </div>
        
        <List<PaisComBandeira>
          title="Países"
          data={paisesFiltrados}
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

export default Country;
