import React, { useState } from "react";
import Navbar from "../components/Navbar";
import "./AdminLogin.css"; // reaproveita o mesmo estilo da tela de login

export default function Cadastro() {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    senha: "",
    confirmarSenha: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Dados cadastrados:", form);
  };

  return (
    <>
      <Navbar />

      <div className="login-bg">
        <div className="login-content">

          {/* Ícone coração */}
          <div className="heart-icon">♡</div>

          <h1 className="login-title">Criar conta</h1>

          <form className="login-card" onSubmit={handleSubmit}>

            <input
              type="text"
              name="nome"
              className="login-input"
              placeholder="Seu nome completo"
              value={form.nome}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              className="login-input"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="senha"
              className="login-input"
              placeholder="Senha"
              value={form.senha}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="confirmarSenha"
              className="login-input"
              placeholder="Confirmar senha"
              value={form.confirmarSenha}
              onChange={handleChange}
              required
            />

            <button className="login-button" type="submit">
              Criar Conta
            </button>

            <p className="signup-text">
              Já tem uma conta?{" "}
              <span className="highlight" onClick={() => window.history.back()}>
                Entrar
              </span>
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
