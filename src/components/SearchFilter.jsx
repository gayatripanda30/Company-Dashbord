import React from "react";

export default function SearchFilter({
  query,
  onQueryChange,
  statusFilter,
  onStatusChange,
}) {
  return (
    <div className="search-filter">
      <input
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="Search name, email, role..."
      />

      <select
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value)}
      >
        <option value="all">All</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>
    </div>
  );
}
