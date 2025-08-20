
"use client";
import React, { useState, useMemo, Suspense, useEffect } from "react";
import ProductGrid from "../components/ProductGrid";
import SearchFilter from "../components/SearchFilter";
import Navbar from "../components/Navbar";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../redux/slice/productSlice";

function ErrorBoundary({ error }) {
  return (
    <div className="bg-red-100 text-red-700 p-4 rounded mb-4">
      <strong>Error:</strong> {error.message}
    </div>
  );
}

export default function Home() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const filteredProducts = useMemo(() => {
    let filtered = Array.isArray(products) ? products : [];
    if (search)
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    if (filter)
      filtered = filtered.filter((p) => p.category === filter);
    return filtered;
  }, [products, search, filter]);

  // Cart logic is now handled in /cart page
  const handleAddToCart = () => {};

  return (
    <>
      <Navbar />
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-white py-12 mb-8 border-b">
        <div className="container mx-auto flex flex-col items-center text-center px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-blue-900 drop-shadow">Welcome to Next Gen Store</h1>
          <p className="text-lg md:text-xl text-gray-600 mb-6 max-w-2xl">Discover the latest products, shop with ease, and enjoy a seamless experience. Fast, modern, and beautiful—just for you.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#products" className="bg-primary text-white px-6 py-3 rounded shadow hover:bg-primary/90 transition">Shop Now</a>
            <a href="/cart" className="bg-white border border-primary text-primary px-6 py-3 rounded shadow hover:bg-primary hover:text-white transition">View Cart</a>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-2 min-h-screen">
        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <h2 className="text-2xl font-bold text-blue-900" id="products">Products</h2>
          <SearchFilter search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} />
        </div>
        {error && <ErrorBoundary error={error} />}
        {/* Product Cards */}
        <div className="flex flex-col gap-8">
          {loading ? (
            <div className="text-center text-lg text-gray-500 py-12">Loading products...</div>
          ) : (
            <ProductGrid products={filteredProducts} onAddToCart={handleAddToCart} />
          )}
        </div>
      </div>
    </>
  );
}
