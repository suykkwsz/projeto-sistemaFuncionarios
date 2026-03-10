import { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { TextField } from "@mui/material";

function Funcionarios() {

  const [funcionarios, setFuncionarios] = useState([]);
  const [busca, setBusca] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/api/funcionarios")
      .then(res => res.json())
      .then(data => setFuncionarios(data));
  }, []);

  const colunas = [
    { field: "id", headerName: "ID", width: 90 },
    { field: "nome", headerName: "Nome", width: 200 },
    { field: "cargo", headerName: "Cargo", width: 150 },
    { field: "salario", headerName: "Salário", width: 150 }
  ];

  const filtrados = funcionarios.filter(f =>
    f.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div style={{ height: 400, width: "100%" }}>
      
      <h2>Funcionários</h2>

      <TextField
        label="Buscar por nome"
        variant="outlined"
        fullWidth
        onChange={(e) => setBusca(e.target.value)}
        style={{ marginBottom: 20 }}
      />

      <DataGrid
        rows={filtrados}
        columns={colunas}
        pageSize={5}
        rowsPerPageOptions={[5]}
      />

    </div>
  );
}

export default Funcionarios;


