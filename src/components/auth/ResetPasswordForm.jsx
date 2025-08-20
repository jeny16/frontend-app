// ResetPasswordForm.jsx
import React, { useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

export default function ResetPasswordForm({ onSubmit, loading, error }) {
  const [form, setForm] = useState({ password: "", confirm: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) return;
    onSubmit(form.password);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-sm mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-2">Reset Password</h2>
      {error && <div className="text-red-500 text-sm">{error}</div>}
      <Input
        name="password"
        type="password"
        placeholder="New Password"
        value={form.password}
        onChange={handleChange}
        required
        aria-label="New Password"
      />
      <Input
        name="confirm"
        type="password"
        placeholder="Confirm Password"
        value={form.confirm}
        onChange={handleChange}
        required
        aria-label="Confirm Password"
      />
      {form.password !== form.confirm && (
        <div className="text-red-500 text-sm">Passwords do not match</div>
      )}
      <Button type="submit" className="w-full" disabled={loading || form.password !== form.confirm}>
        {loading ? "Resetting..." : "Reset Password"}
      </Button>
    </form>
  );
}
