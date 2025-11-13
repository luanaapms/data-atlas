import React, { useEffect, useState } from "react";
import FormCity from "../../components/Forms/FormCity";
import List from "../../components/List/List";
import api from "../../services/api";
import "./City.css";

interface Cidade {
    id: number;
    nome: string;
    populacao: number;
    latitude: number;
    longitude: number;
    id_pais: number;
}

const City: React.FC = () => {
    const [cidades, setCidades] = useState<Cidade[]>([]);
    const [loading, setLoading] = useState(false);
    const [editing, setEditing] = useState<Cidade | null>(null);

    const fetchCidades = async () => {
        setLoading(true);
        try {
            const response = await api.get<Cidade[]>("/cidades");
            setCidades(response.data);
        } catch (err) {
            console.error(`Erro ao buscar as cidades: ${err}`);
        } finally {
            setLoading(false);
        };
    };

    useEffect(() => {
        fetchCidades()
    }, []);

    const handleEdit = (item: Cidade) => {
        setEditing(item);
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Deseja realmente excluir esta cidade?")) return;
        try {
            await api.delete(`/api/cidades/${id}`);
            setCidades((prev) => prev.filter((c) => c.id !== id));
        } catch (err) {
            console.error("Erro ao excluir cidade:", err);
        }
    };

    const columns = [
        { key: "nome" as keyof Cidade, label: "Nome" },
        { key: "populacao" as keyof Cidade, label: "População" },
        { key: "latitude" as keyof Cidade, label: "Latitude" },
        { key: "longitude" as keyof Cidade, label: "Longitude" },
        { key: "id_pais" as keyof Cidade, label: "País (ID)" },
    ];

    return (
        <div className="city-page">
            <List<Cidade>
                title="Cidades"
                data={cidades}
                columns={columns}
                onEdit={handleEdit}
                onDelete={handleDelete}
                filterKey="nome"
                itemsPerPage={10}
            />
        </div>
    )
};

export default City;