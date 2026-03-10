// src/MenuSuperior.jsx
import { AppBar, Toolbar, Typography, Button } from "@mui/material";

export default function MenuSuperior({ onLogout }) {
  return (
    <AppBar position="static" sx={{ backgroundColor: '#1976d2' }}> 
      {/* Azul do seu tema, você pode alterar */}
      <Toolbar>
        {/* Título do sistema */}
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Sistema de Funcionários
        </Typography>

        {/* Botão de Logout no canto direito */}
        <Button
          variant="contained"
          onClick={onLogout}
          sx={{
            backgroundColor: '#dc004e', // vermelho do tema
            color: '#fff',
            '&:hover': {
              backgroundColor: '#a3003b', // vermelho escuro ao passar o mouse
            },
          }}
        >
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
}