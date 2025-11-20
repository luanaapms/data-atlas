import { useState, useEffect } from "react";
import "./List.css";

interface ListProps<T> {
  title: string;
  data: T[];
  columns: { key: keyof T; label: string }[];
  onEdit: (item: T) => void;
  onDelete: (id: number) => void;
  filterKey?: keyof T;
  itemsPerPage?: number;
  extraButton?: React.ReactNode;
}

function List<T extends { id: number }>({
  title,
  data,
  columns,
  onEdit,
  onDelete,
  filterKey,
  itemsPerPage = 5,
  extraButton,
}: ListProps<T>) {
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(1);
  const [filteredData, setFilteredData] = useState<T[]>([]);

  useEffect(() => {
    let filtered = data;

    if (filter && filterKey) {
      filtered = data.filter((item) =>
        String(item[filterKey])
          .toLowerCase()
          .includes(filter.toLowerCase())
      );
    }

    setFilteredData(filtered);
    setPage(1);
  }, [filter, data]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const start = (page - 1) * itemsPerPage;
  const paginated = filteredData.slice(start, start + itemsPerPage);

  return (
    <div className="list">
      <h2>{title}</h2>

      {filterKey && (
        <div className="filter-row">
          <input
            className="filter-input"
            placeholder={`Filtrar por ${String(filterKey)}`}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
          {extraButton && <div className="extra-actions">{extraButton}</div>}
        </div>
      )}

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={String(col.key)}>{col.label}</th>
              ))}
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {paginated.length > 0 ? (
              paginated.map((item) => (
                <tr key={item.id}>
                  {columns.map((col) => {
                    const value = item[col.key];

                    const isImage =
                      typeof value === "string" &&
                      (value.startsWith("http") || value.startsWith("https"));

                    return (
                      <td key={String(col.key)}>
                        {isImage ? (
                          <img
                            src={value}
                            alt="imagem"
                            style={{ width: 40, height: 25, objectFit: "cover" }}
                          />
                        ) : (
                          String(value)
                        )}
                      </td>
                    );
                  })}

                  <td className="actions">
                    <button onClick={() => onEdit(item)}>Editar</button>
                    <button className="delete" onClick={() => onDelete(item.id)}>
                      Excluir
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length + 1}>Nenhum registro encontrado.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            className={page === i + 1 ? "active" : ""}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

export default List;
