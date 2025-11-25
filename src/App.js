import React, { useState, useMemo } from "react";
import kpiData from "./data/kpis.json";
import tableData from "./data/table.json";

import KpiCards from "./components/KpiCards";
import LineChartCard from "./components/LineChartCard";
import BarChartCard from "./components/BarChartCard";
import DataTable from "./components/DataTable";
import SearchFilter from "./components/SearchFilter";

import "./App.css";

export default function App() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredTable = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tableData.filter((row) => {
      const matchesQuery =
        q === "" ||
        row.name.toLowerCase().includes(q) ||
        row.email.toLowerCase().includes(q) ||
        row.role.toLowerCase().includes(q);

      const matchesStatus =
        statusFilter === "all" || row.status === statusFilter;

      return matchesQuery && matchesStatus;
    });
  }, [query, statusFilter]);

  return (
    <div className="app-root">
      <header className="topbar">
        <h1>Company Dashboard</h1>
        <div className="user">Welcome, Admin</div>
      </header>

      <main className="container">
        <section className="kpi-row">
          <KpiCards items={kpiData} />
        </section>

        <section className="charts-row">
          <LineChartCard />
          <BarChartCard />
        </section>

        <section className="table-section">
          <div className="table-header">
            <h2>Users</h2>
            <SearchFilter
              query={query}
              onQueryChange={setQuery}
              statusFilter={statusFilter}
              onStatusChange={setStatusFilter}
            />
          </div>

          <DataTable data={filteredTable} />
        </section>
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} Company Dashboard — Built with React
      </footer>
    </div>
  );
}
