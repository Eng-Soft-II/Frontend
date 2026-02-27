import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { useLocation } from "react-router-dom";
import "./Dashboard.css";

export default function Dashboard() {
  const location = useLocation();
  const { userType } = location.state || { userType: "adotante" };

  const [adoptionRequests] = useState([
    { id: 1, animal: "Thor", date: "01/11/2025", status: "Pendente" },
    { id: 2, animal: "Luna", date: "28/10/2025", status: "Aprovada" },
  ]);

  const [animals] = useState([
    { id: 1, name: "Thor", species: "Cão", active: true },
    { id: 2, name: "Luna", species: "Gato", active: true },
  ]);

  const [users] = useState([
    { id: 1, name: "Carlos", role: "Adotante", active: true },
    { id: 2, name: "Ana", role: "Voluntário", active: false },
  ]);

  const [volunteerRequests] = useState([
    { id: 1, name: "Maria", status: "Pendente" },
  ]);

  return (
    <>
      <Navbar />
      <div className="container dashboard-container mt-5"  style={{backgroundColor: "#ffeef5"}}>

        {/* Adotante */}
        {userType === "adotante" && (
          <>
            <h2 className="mt-4 mb-3">Minhas Requisições de Adoção</h2>
            <div className="table-responsive table-custom p-3 mb-4">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>Animal</th>
                    <th>Data</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {adoptionRequests.map((req) => (
                    <tr key={req.id}>
                      <td>{req.animal}</td>
                      <td>{req.date}</td>
                      <td>{req.status}</td>
                      <td>
                        {req.status === "Pendente" && (
                          <button className="btn btn-reject btn-sm">Cancelar</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button
              className="btn btn-primary-action"
              onClick={() => alert("Solicitação de voluntário enviada!")}
            >
              Quero ser voluntário
            </button>
          </>
        )}

        {/* Voluntário */}
        {userType === "voluntario" && (
          <>
            <h2 className="mt-4 mb-3">Solicitações de Adoção</h2>
            <div className="table-responsive table-custom p-3 mb-4">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>Animal</th>
                    <th>Data</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {adoptionRequests.map((req) => (
                    <tr key={req.id}>
                      <td>{req.animal}</td>
                      <td>{req.date}</td>
                      <td>{req.status}</td>
                      <td>
                        <button className="btn btn-approve btn-sm me-2">Aprovar</button>
                        <button className="btn btn-reject btn-sm">Rejeitar</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <hr/>

            <h2 className="mt-4 mb-3">Animais</h2>
            <button
              className="btn btn-primary-action mb-2"
              onClick={() => alert("Abrir formulário de cadastro")}
            >
              Cadastrar Animal
            </button>
            <div className="table-responsive table-custom p-3 mb-4">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>Nome</th>
                    <th>Espécie</th>
                    <th>Ativo</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {animals.map((animal) => (
                    <tr key={animal.id}>
                      <td>{animal.name}</td>
                      <td>{animal.species}</td>
                      <td>{animal.active ? "Sim" : "Não"}</td>
                      <td>
                        <button className="btn btn-edit btn-sm me-2">Editar</button>
                        <button
                          className={`btn btn-sm ${
                            animal.active ? "btn-reject" : "btn-approve"
                          }`}
                        >
                          {animal.active ? "Inativar" : "Ativar"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <hr/>

            <h2 className="mt-4 mb-3">Usuários</h2>
            <div className="table-responsive table-custom p-3 mb-4">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>Nome</th>
                    <th>Função</th>
                    <th>Ativo</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.role}</td>
                      <td>{user.active ? "Sim" : "Não"}</td>
                      <td>
                        <button className="btn btn-edit btn-sm me-2">Editar</button>
                        <button
                          className={`btn btn-sm ${
                            user.active ? "btn-reject" : "btn-approve"
                          }`}
                        >
                          {user.active ? "Inativar" : "Ativar"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <hr/>

            <h2 className="mt-4 mb-4">Solicitações de Voluntariado</h2>
            <div className="table-responsive table-custom p-3 mb-4">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>Nome</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {volunteerRequests.map((req) => (
                    <tr key={req.id}>
                      <td>{req.name}</td>
                      <td>{req.status}</td>
                      <td>
                        <button className="btn btn-approve btn-sm me-2">Aprovar</button>
                        <button className="btn btn-reject btn-sm">Rejeitar</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </>
  );
}
