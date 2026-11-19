import React, { useState } from "react";
import { createUserWithEmailAndPassword, signOut } from "firebase/auth";
import { ref, set } from "firebase/database";
import { auth, database } from "./firebaseConfig";
import logoSipdus from "../assets/sipdus_logo.png";

export default function TelaCadastroMedico({ setTela }) {
  const [nome, setNome] = useState("");
  const [crm, setCrm] = useState("");
  const [uf, setUf] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState(false);
  const [carregando, setCarregando] = useState(false);

  const handleCadastro = async () => {
    setErro("");

    if (!nome.trim() || !crm.trim() || !uf.trim() || !email.trim() || !senha || !confirmarSenha) {
      setErro("Preencha todos os campos.");
      return;
    }
    if (uf.trim().length !== 2) {
      setErro("UF deve ter 2 letras (ex: SP).");
      return;
    }
    if (senha.length < 6) {
      setErro("A senha precisa ter pelo menos 6 caracteres.");
      return;
    }
    if (senha !== confirmarSenha) {
      setErro("As senhas não coincidem.");
      return;
    }

    setCarregando(true);

    let credencial;
    try {
      credencial = await createUserWithEmailAndPassword(auth, email.trim(), senha);
    } catch (error) {
      setCarregando(false);
      switch (error.code) {
        case "auth/email-already-in-use":
          setErro("Já existe uma conta com esse email.");
          break;
        case "auth/invalid-email":
          setErro("Email inválido.");
          break;
        case "auth/weak-password":
          setErro("Senha muito fraca. Use pelo menos 6 caracteres.");
          break;
        default:
          setErro("Não foi possível criar a conta. Tente novamente.");
      }
      return;
    }

    try {
      await set(ref(database, `medicos/${credencial.user.uid}`), {
        nome: nome.trim(),
        crm: crm.trim(),
        uf: uf.trim().toUpperCase(),
        email: email.trim(),
        aprovado: false,
      });

      await signOut(auth);

      setCarregando(false);
      setSucesso(true);
      setTimeout(() => {
        setSucesso(false);
        setTela("loginMedico"); // CORRIGIDO: volta para a tela de login
      }, 4000);
    } catch (error) {
      console.error("Falha ao salvar cadastro do médico:", error);
      try {
        await credencial.user.delete();
      } catch (erroAoDesfazer) {
        console.error("Não foi possível desfazer a conta após a falha:", erroAoDesfazer);
      }
      await signOut(auth).catch(() => {});

      setCarregando(false);
      setErro(
        `Não foi possível salvar seu cadastro (erro: ${error.code || error.message}). Tente novamente.`
      );
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.blob1}></div>
      <div style={styles.blob2}></div>

      <div style={styles.card}>
        <img src={logoSipdus} alt="Sipdus" style={styles.logo} />

        <p style={styles.titulo}>Área do Profissional</p>
        <p style={styles.subtitulo}>Crie seu acesso de médico</p>

        {/* ABAS PARA ALTERNAR */}
        <div style={styles.tabs}>
          <button style={styles.tab} onClick={() => setTela("loginmedico")}>
            <span style={styles.textoTab}>Entrar</span>
          </button>
          <button style={styles.tabAtiva}>
            <span style={styles.textoTabAtiva}>Criar conta</span>
          </button>
        </div>

        {sucesso && (
          <div style={styles.notificacao}>
            <span style={styles.notificacaoTexto}>
              ✓ Cadastro enviado! Aguardando validação do CRM.
            </span>
          </div>
        )}

        {erro && (
          <div style={styles.avisoErro}>
            <span style={styles.avisoErroTexto}>{erro}</span>
          </div>
        )}

        <label style={styles.label}>Nome completo</label>
        <input style={styles.input} value={nome} onChange={(e) => setNome(e.target.value)} />

        <div style={styles.linhaDupla}>
          <div style={styles.colunaCrm}>
            <label style={styles.label}>CRM</label>
            <input style={styles.input} value={crm} onChange={(e) => setCrm(e.target.value)} />
          </div>
          <div style={styles.colunaUf}>
            <label style={styles.label}>UF</label>
            <input
              style={styles.input}
              value={uf}
              onChange={(e) => setUf(e.target.value)}
              maxLength={2}
              placeholder="SP"
            />
          </div>
        </div>

        <label style={styles.label}>Email</label>
        <input
          style={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoCapitalize="none"
        />

        <label style={styles.label}>Senha</label>
        <input
          style={styles.input}
          type="password"
          placeholder="••••••••"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        <label style={styles.label}>Confirmar senha</label>
        <input
          style={styles.input}
          type="password"
          placeholder="••••••••"
          value={confirmarSenha}
          onChange={(e) => setConfirmarSenha(e.target.value)}
        />

        <button style={styles.botao} onClick={handleCadastro} disabled={carregando}>
          <span style={styles.textoBotao}>{carregando ? "Enviando..." : "Criar cadastro"}</span>
        </button>

      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    width: "100%",
    backgroundColor: "#f7f9fc",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
    fontFamily: "'Hanken Grotesk', sans-serif",
    padding: "40px 20px",
    boxSizing: "border-box",
  },
  blob1: {
    position: "absolute", width: 420, height: 420, borderRadius: "50%",
    filter: "blur(90px)", opacity: 0.15, background: "#185FA5", top: -120, left: -120, zIndex: 0,
  },
  blob2: {
    position: "absolute", width: 480, height: 480, borderRadius: "50%",
    filter: "blur(90px)", opacity: 0.15, background: "#24C1D8", bottom: -160, right: -140, zIndex: 0,
  },
  card: {
    position: "relative", zIndex: 1, width: 380,
    background: "rgba(255, 255, 255, 0.95)", backdropFilter: "blur(10px)",
    boxShadow: "0px 4px 20px rgba(0,0,0,0.08)", borderRadius: 16, padding: 28,
    boxSizing: "border-box",
  },
  logo: { width: 180, height: 126, objectFit: "contain", display: "block", margin: "0 auto 10px auto" },
  titulo: { fontSize: 17, fontWeight: "bold", color: "#000", textAlign: "center", margin: "0 0 4px 0" },
  subtitulo: { fontSize: 12, color: "#666", textAlign: "center", margin: "0 0 20px 0" },

  // ESTILOS DAS ABAS
  tabs: {
    display: "flex",
    flexDirection: "row",
    backgroundColor: "#F0EEEE",
    borderRadius: 8,
    marginBottom: 20,
    overflow: "hidden",
  },
  tabAtiva: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: "8px 0",
    border: "none",
    cursor: "pointer",
  },
  tab: {
    flex: 1,
    backgroundColor: "transparent",
    padding: "8px 0",
    border: "none",
    cursor: "pointer",
  },
  textoTabAtiva: { fontWeight: "bold", color: "#185FA5", fontSize: 13 },
  textoTab: { color: "#666", fontSize: 13 },

  notificacao: { backgroundColor: "#e6f4ea", borderRadius: 8, padding: 12, marginBottom: 16, border: "1px solid #34a853" },
  notificacaoTexto: { color: "#1e7e34", fontSize: 13, fontWeight: "bold", textAlign: "center", display: "block" },
  avisoErro: { backgroundColor: "#fdeaea", borderRadius: 8, padding: 10, marginBottom: 16 },
  avisoErroTexto: { color: "#c62828", fontSize: 12, fontWeight: "bold", display: "block", textAlign: "center" },
  label: { display: "block", fontSize: 15, color: "#000000", marginBottom: 8 },
  input: {
    width: "100%", backgroundColor: "#F0EEEE", border: "none", borderRadius: 8,
    padding: "0 14px", height: 40, marginBottom: 18, color: "#000000",
    boxSizing: "border-box", outline: "none",
  },
  linhaDupla: { display: "flex", flexDirection: "row", gap: 12 },
  colunaCrm: { flex: 2 },
  colunaUf: { flex: 1 },
  botao: {
    width: "100%", backgroundColor: "#185FA5", height: 50, borderRadius: 8,
    border: "none", cursor: "pointer", marginTop: 8,
  },
  textoBotao: { color: "#FFFFFF", fontWeight: "bold", fontSize: 16 },
  voltarBotao: { background: "none", border: "none", cursor: "pointer", width: "100%", marginTop: 18, padding: 0 },
  voltarTexto: { textAlign: "center", color: "#666", fontSize: 13, display: "block" },
};