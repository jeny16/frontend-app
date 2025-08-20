"use client";
// Navbar.jsx
import React from "react";
import Link from "next/link";
import { useSelector } from "react-redux";
import { FaShoppingCart, FaUserCircle } from "react-icons/fa";

export default function Navbar() {
const cartCount = useSelector((state) => state.cart.cart.items.length);
  const user = useSelector((state) => state.auth.user);

  return (
    <nav className="w-full bg-white shadow flex items-center justify-between px-6 py-3 mb-8">
      <div className="flex items-center gap-2">
        <span className="text-2xl font-bold tracking-tight text-primary">Next Gen</span>
      </div>
      <div className="flex items-center gap-6">
        <Link href="/cart" className="relative flex items-center">
          <FaShoppingCart className="w-6 h-6 text-primary" />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5">
              {cartCount}
            </span>
          )}
        </Link>
        {user ? (
          <div className="flex items-center gap-2 ml-4">
            <FaUserCircle className="w-7 h-7 text-primary" />
            <span className="text-sm font-medium">{user.name}</span>
          </div>
        ) : (
          <Link href="/auth" className="ml-4 flex items-center gap-2">
            <FaUserCircle className="w-7 h-7 text-primary" />
          </Link>
        )}
      </div>
    </nav>
  );
}
