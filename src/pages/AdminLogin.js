import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // Simulação de login
    if (email === "adotante@example.com") {
      navigate("/dashboard", { state: { userType: "adotante" } });
    } else if (email === "voluntario@example.com") {
      navigate("/dashboard", { state: { userType: "voluntario" } });
    } else {
      alert("Usuário ou senha inválidos!");
    }
  };

  return (
    <>
      <Navbar />
      <div className="login-bg">
        <div className="login-content">
          <div className="heart-icon">♡</div>
          <h1 className="login-title">Protetoras em Ação</h1>
          <h2 className="login-subtitle">Bem-vinda de volta!</h2>

          <div className="login-card">
            <input
              type="text"
              placeholder="Email ou nome de usuário"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="login-input"
            />
            <input
              type="password"
              placeholder="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="login-input"
            />
            <div className="forgot-password">Esqueceu sua senha?</div>

            <button className="login-button" onClick={handleLogin}>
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
