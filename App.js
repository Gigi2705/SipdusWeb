import { useState } from "react";

import TelaInicial from "./src/components/TelaInicial";
import TelaLogin from "./src/components/TelaLogin";
import TelaCriarConta from "./src/components/TelaCriarConta";
import TelaEsqueceuSenha from "./src/components/TelaEsqueceuSenha";
import TelaDashboard from "./src/components/TelaDashboard";

export default function App() {
  const [tela, setTela] = useState("inicio");

  if (tela === "inicio") return <TelaInicial setTela={setTela} />;
  if (tela === "login") return <TelaLogin setTela={setTela} />;
  if (tela === "criar") return <TelaCriarConta setTela={setTela} />;
  if (tela === "esqueceu") return <TelaEsqueceuSenha setTela={setTela} />;
  if (tela === "dashboard") return <TelaDashboard setTela={setTela} />;
}