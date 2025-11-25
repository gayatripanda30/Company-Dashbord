import React, { useState } from "react";

export default function DataTable({ data = [] }) {
  const [sortKey, setSortKey] = useState(null);
  const [direction, setDirection] = useState("asc");

  function sortBy(key) {
    if (sortKey === key) {
      setDirection((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setDirection("asc");
    }
  }

  const sorted = [...data].sort((a, b) => {
    if (!sortKey) return 0;

    const av = a[sortKey];
    const bv = b[sortKey];

    if (typeof av === "string") {
      return direction === "asc"
        ? av.localeCompare(bv)
        : bv.localeCompare(av);
    }

    return direction === "asc" ? av - bv : bv - av;
  });

  return (
    <div className="data-table">
      <table>
        <thead>
          <tr>
            <th onClick={() => sortBy("name")}>Name</th>
            <th onClick={() => sortBy("email")}>Email</th>
            <th onClick={() => sortBy("role")}>Role</th>
            <th onClick={() => sortBy("status")}>Status</th>
            <th onClick={() => sortBy("lastSeen")}>Last Seen</th>
          </tr>
        </thead>

        <tbody>
          {sorted.map((row) => (
            <tr
              key={row.id}
              className={row.status === "inactive" ? "muted" : ""}
            >
              <td>{row.name}</td>
              <td>{row.email}</td>
              <td>{row.role}</td>
              <td>
                <span className={`badge ${row.status}`}>{row.status}</span>
              </td>
              <td>{row.lastSeen}</td>
            </tr>
          ))}

          {sorted.length === 0 && (
            <tr>
              <td colSpan="5" style={{ textAlign: "center", padding: "1rem" }}>
                No results
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
