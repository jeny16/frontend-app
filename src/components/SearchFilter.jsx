"use client";
// SearchFilter.jsx
import React from "react";
import { Input } from "../components/ui/input";

export default function SearchFilter({ search, setSearch, filter, setFilter }) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      <Input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full sm:w-1/2"
        aria-label="Search products"
      />
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="w-full sm:w-1/4 border rounded px-2 py-1"
        aria-label="Filter products"
      >
        <option value="">All Categories</option>
        <option value="electronics">Electronics</option>
        <option value="clothing">Clothing</option>
        <option value="books">Books</option>
      </select>
    </div>
  );
}
