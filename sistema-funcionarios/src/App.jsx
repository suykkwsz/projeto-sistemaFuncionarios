import { useState } from "react";
import Login from "./Login";
import Funcionarios from "./Funcionarios";
import MenuSuperior from "./MenuSuperior";

function App() {
  const [logado, setLogado] = useState(false);

  return (
    <>
      {logado ? (
        <>
          <MenuSuperior onLogout={() => setLogado(false)} />
          <Funcionarios />
        </>
      ) : (
        <Login onLogin={() => setLogado(true)} />
      )}
    </>
  );
}

export default App;