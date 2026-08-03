import { useState } from "react";

import TelaInicial from "./components/TelaInicial";
import TelaLogin from "./components/TelaLogin";
import TelaCriarConta from "./components/TelaCriarConta";
import TelaEsqueceuSenha from "./components/TelaEsqueceuSenha";
import TelaDashboard from "./components/TelaDashboard";
import TelaMedico from "./components/TelaMedico";
import TelaPaciente from "./components/TelaPaciente";
import TelaLoginMedico from "./components/TelaLoginMedico";
import TelaCadastroMedico from "./components/TelaCadastroMedico";

export default function App() {
  const [tela, setTela] = useState("inicio");
  const [pacienteSelecionadoId, setPacienteSelecionadoId] = useState(null);

  if (tela === "inicio") return <TelaInicial setTela={setTela} />;
  if (tela === "login") return <TelaLogin setTela={setTela} />;
  if (tela === "criar") return <TelaCriarConta setTela={setTela} />;
  if (tela === "esqueceu") return <TelaEsqueceuSenha setTela={setTela} />;
  if (tela === "dashboard") return <TelaDashboard setTela={setTela} />;

  if (tela === "medico")
    return (
      <TelaMedico
        setTela={setTela}
        onSelecionarPaciente={(id) => setPacienteSelecionadoId(id)}
      />
    );

  if (tela === "paciente")
    return <TelaPaciente pacienteId={pacienteSelecionadoId} setTela={setTela} />;

  if (tela === "loginmedico") return <TelaLoginMedico setTela={setTela} />;
  if (tela === "cadastromedico") return <TelaCadastroMedico setTela={setTela} />;
}