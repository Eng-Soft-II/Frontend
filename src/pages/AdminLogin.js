import React from "react";
import Navbar from "../components/Navbar";
import "./AdminLogin.css";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const navigate = useNavigate(); // ✅ Agora está dentro do componente!

  return (
    <>
      <Navbar />

      <div className="login-bg">

        <div className="login-content">

          {/* Ícone coração */}
          <div className="heart-icon">♡</div>

          {/* Título */}
          <h1 className="login-title">Protetoras em Ação</h1>
          <h2 className="login-subtitle">Bem-vinda de volta!</h2>

          {/* Card */}
          <div className="login-card">

            <input 
              type="text" 
              className="login-input" 
              placeholder="Email ou nome de usuário" 
            />

            <input 
              type="password" 
              className="login-input" 
              placeholder="Senha" 
            />

            <div className="forgot-password">
              Esqueceu sua senha?
            </div>

            <button className="login-button">
              Entrar
            </button>

            <p className="signup-text">
              Não tem uma conta?{" "}
              <span
                className="highlight"
                onClick={() => navigate("/cadastro")}
              >
                Cadastre-se
              </span>
            </p>

          </div>
        </div>
      </div>
    </>
  );
}
