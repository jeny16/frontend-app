"use client";
// Cart.jsx
import React from "react";
import { Card, CardContent } from "../components/ui/card";

export default function Cart({ cart, onUpdateQty, onRemove, onCheckout }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  return (
    <Card className="w-full max-w-md mx-auto mb-8">
      <CardContent>
        <h2 className="text-xl font-bold mb-4">Shopping Cart</h2>
        {cart.length === 0 ? (
          <p className="text-gray-500">Your cart is empty.</p>
        ) : (
          <ul className="divide-y">
            {cart.map((item) => (
              <li key={item.id} className="flex items-center justify-between py-2">
                <span>{item.name}</span>
                <div className="flex items-center gap-2">
                  <button onClick={() => onUpdateQty(item.id, item.qty - 1)} disabled={item.qty === 1} aria-label="Decrease quantity">-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => onUpdateQty(item.id, item.qty + 1)} aria-label="Increase quantity">+</button>
                  <button onClick={() => onRemove(item.id)} aria-label="Remove from cart" className="text-red-500 ml-2">Remove</button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className="flex justify-between items-center mt-4">
          <span className="font-bold">Total: ${total.toFixed(2)}</span>
          <button
            className="bg-primary text-white px-4 py-2 rounded disabled:opacity-50"
            onClick={onCheckout}
            disabled={cart.length === 0}
            aria-label="Checkout"
          >
            Checkout
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
