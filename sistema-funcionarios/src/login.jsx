// src/Login.jsx
import { useState } from "react";
import { Button, TextField, Box, Typography, Alert } from "@mui/material";

function Login({ onLogin }) {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  const autenticar = () => {
    fetch("http://localhost:8080/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ usuario, senha }),
    })
      .then(res => res.json())
      .then(data => {
        if (data === true) {
          onLogin();
        } else {
          setErro("Usuário ou senha inválidos");
        }
      });
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",           // ocupa a altura total da tela
        display: "flex",               // ativa flexbox
        justifyContent: "center",      // centraliza verticalmente
        alignItems: "center",          // centraliza horizontalmente
        bgcolor: "#f5f5f5",           // fundo leve
        p: 2,                          // padding opcional
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 400,               // largura máxima do card
          p: 4,
          display: "flex",
          flexDirection: "column",
          gap: 2,
          boxShadow: 3,
          borderRadius: 2,
          bgcolor: "background.paper"  // fundo branco do tema
        }}
      >
        <Typography variant="h4" color="primary" align="center">
          Tela de Acesso
        </Typography>

        <TextField
          label="Usuário"
          variant="outlined"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          fullWidth
        />

        <TextField
          label="Senha"
          type="password"
          variant="outlined"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          fullWidth
        />

        <Button
          variant="contained"
          color="secondary"
          onClick={autenticar}
          fullWidth
        >
          Entrar
        </Button>

        {erro && <Alert severity="error">{erro}</Alert>}
      </Box>
    </Box>
  );
}

export default Login;