"use client";
// CheckoutForm.jsx
import React, { useState } from "react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";

export default function CheckoutForm({ onSubmit, loading }) {
  const [form, setForm] = useState({ name: "", email: "", address: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name) errs.name = "Name is required";
    if (!form.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) errs.email = "Valid email required";
    if (!form.address) errs.address = "Address is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
      <div>
        <Input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          aria-label="Name"
        />
        {errors.name && <span className="text-red-500 text-sm">{errors.name}</span>}
      </div>
      <div>
        <Input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          aria-label="Email"
        />
        {errors.email && <span className="text-red-500 text-sm">{errors.email}</span>}
      </div>
      <div>
        <Input
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
          aria-label="Address"
        />
        {errors.address && <span className="text-red-500 text-sm">{errors.address}</span>}
      </div>
      <Button type="submit" disabled={loading} className="w-full">
        {loading ? "Processing..." : "Place Order"}
      </Button>
    </form>
  );
}
