import { useState } from "react";

import TelaLogin from "./src/components/TelaLogin";
import TelaCriarConta from "./src/components/TelaCriarConta";

export default function App() {
  const [tela, setTela] = useState("login");

  return tela === "login" ? (
    <TelaLogin setTela={setTela} />
  ) : (
    <TelaCriarConta setTela={setTela} />
  );
}