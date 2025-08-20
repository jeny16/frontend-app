// AuthPage.jsx
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, register, forgotPassword, resetPassword } from "../../redux/auth/authActions";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import ForgotPasswordForm from "./ForgotPasswordForm";
import ResetPasswordForm from "./ResetPasswordForm";

export default function AuthPage() {
  const [mode, setMode] = useState("login");
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  const handleLogin = (data) => dispatch(login(data));
  const handleRegister = (data) => dispatch(register(data));
  const handleForgot = (email) => dispatch(forgotPassword(email));
  const handleReset = (password) => dispatch(resetPassword({ password }));

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <div className="mb-4 flex gap-2">
        <button onClick={() => setMode("login")} className={`px-4 py-2 rounded ${mode === "login" ? "bg-primary text-white" : "bg-white border"}`}>Login</button>
        <button onClick={() => setMode("register")} className={`px-4 py-2 rounded ${mode === "register" ? "bg-primary text-white" : "bg-white border"}`}>Register</button>
        <button onClick={() => setMode("forgot")} className={`px-4 py-2 rounded ${mode === "forgot" ? "bg-primary text-white" : "bg-white border"}`}>Forgot Password</button>
        <button onClick={() => setMode("reset")} className={`px-4 py-2 rounded ${mode === "reset" ? "bg-primary text-white" : "bg-white border"}`}>Reset Password</button>
      </div>
      {mode === "login" && <LoginForm onSubmit={handleLogin} loading={loading} error={error} />}
      {mode === "register" && <RegisterForm onSubmit={handleRegister} loading={loading} error={error} />}
      {mode === "forgot" && <ForgotPasswordForm onSubmit={handleForgot} loading={loading} error={error} />}
      {mode === "reset" && <ResetPasswordForm onSubmit={handleReset} loading={loading} error={error} />}
    </div>
  );
}
