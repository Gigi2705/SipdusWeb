import React, { useState } from "react";
import { signInWithEmailAndPassword, sendEmailVerification, signOut } from "firebase/auth";
import { auth } from "./firebaseConfig";
import logoSipdus from "../assets/sipdus_logo.png";

export default function TelaLogin({ setTela }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [precisaVerificar, setPrecisaVerificar] = useState(false);
  const [usuarioNaoVerificado, setUsuarioNaoVerificado] = useState(null);
  const [reenviado, setReenviado] = useState(false);

  const handleLogin = async () => {
    setErro("");
    setPrecisaVerificar(false);
    setReenviado(false);

    if (!email.trim() || !senha) {
      setErro("Preencha email e senha.");
      return;
    }

    setCarregando(true);
    try {
      const credencial = await signInWithEmailAndPassword(auth, email.trim(), senha);

      if (!credencial.user.emailVerified) {
        setUsuarioNaoVerificado(credencial.user);
        await signOut(auth);
        setErro("Você ainda não confirmou seu email. Verifique sua caixa de entrada (e o spam).");
        setPrecisaVerificar(true);
        setCarregando(false);
        return;
      }

      setCarregando(false);
      setTela("dashboard");
    } catch (error) {
      setCarregando(false);
      switch (error.code) {
        case "auth/invalid-email":
          setErro("Email inválido.");
          break;
        case "auth/user-not-found":
        case "auth/wrong-password":
        case "auth/invalid-credential":
          setErro("Email ou senha incorretos.");
          break;
        default:
          setErro("Não foi possível entrar. Tente novamente.");
      }
    }
  };

  const handleReenviarVerificacao = async () => {
    if (!usuarioNaoVerificado) return;
    try {
      await sendEmailVerification(usuarioNaoVerificado);
      setReenviado(true);
    } catch {
      setErro("Não foi possível reenviar o email agora. Tente de novo em instantes.");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.blob1}></div>
      <div style={styles.blob2}></div>

      <div style={styles.card}>
        <img src={logoSipdus} alt="Sipdus" style={styles.logo} />

        <div style={styles.tabs}>
          <button style={styles.tabAtiva}>
            <span style={styles.textoTabAtiva}>Entrar</span>
          </button>

          <button style={styles.tab} onClick={() => setTela("criar")}>
            <span style={styles.textoTab}>Criar conta</span>
          </button>
        </div>

        {erro && (
          <div style={styles.avisoErro}>
            <span style={styles.avisoErroTexto}>{erro}</span>
          </div>
        )}

        {precisaVerificar && !reenviado && (
          <button style={styles.reenviarBotao} onClick={handleReenviarVerificacao}>
            <span style={styles.reenviarTexto}>Reenviar email de verificação</span>
          </button>
        )}

        {reenviado && (
          <div style={styles.notificacao}>
            <span style={styles.notificacaoTexto}>✓ Email de verificação reenviado.</span>
          </div>
        )}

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

        <button style={styles.botao} onClick={handleLogin} disabled={carregando}>
          <span style={styles.textoBotao}>{carregando ? "Entrando..." : "Entrar"}</span>
        </button>

        <button style={styles.esqueceuBotao} onClick={() => setTela("esqueceu")}>
          <span style={styles.esqueceu}>Esqueceu sua senha?</span>
        </button>

        {/* 👇 BOTÃO NOVO */}
        <button style={styles.voltarBotao} onClick={() => setTela("inicio")}>
          <span style={styles.voltarTexto}>← Voltar ao site</span>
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
  },

  blob1: {
    position: "absolute",
    width: 420,
    height: 420,
    borderRadius: "50%",
    filter: "blur(90px)",
    opacity: 0.15,
    background: "#24C1D8",
    top: -120,
    left: -120,
    zIndex: 0,
  },
  blob2: {
    position: "absolute",
    width: 480,
    height: 480,
    borderRadius: "50%",
    filter: "blur(90px)",
    opacity: 0.15,
    background: "#DC1429",
    bottom: -160,
    right: -140,
    zIndex: 0,
  },

  card: {
    position: "relative",
    zIndex: 1,
    width: 350,
    background: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(10px)",
    boxShadow: "0px 4px 20px rgba(0,0,0,0.08)",
    borderRadius: 16,
    padding: 28,
  },

  logo: {
    width: 200,
    height: 140,
    objectFit: "contain",
    display: "block",
    margin: "0 auto 18px auto",
  },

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

  textoTabAtiva: {
    fontWeight: "bold",
    color: "#000000",
    fontSize: 13,
  },

  textoTab: {
    color: "#000000",
    fontSize: 13,
  },

  avisoErro: {
    backgroundColor: "#fdeaea",
    borderRadius: 8,
    padding: 10,
    marginBottom: 16,
  },

  avisoErroTexto: {
    color: "#c62828",
    fontSize: 12,
    fontWeight: "bold",
    display: "block",
    textAlign: "center",
  },

  reenviarBotao: {
    background: "none",
    border: "none",
    cursor: "pointer",
    width: "100%",
    marginBottom: 16,
    padding: 0,
  },

  reenviarTexto: {
    color: "#185FA5",
    fontWeight: "bold",
    fontSize: 13,
    textAlign: "center",
    display: "block",
  },

  notificacao: {
    backgroundColor: "#e6f4ea",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    border: "1px solid #34a853",
  },

  notificacaoTexto: {
    color: "#1e7e34",
    fontSize: 13,
    fontWeight: "bold",
    textAlign: "center",
    display: "block",
  },

  label: {
    display: "block",
    fontSize: 15,
    color: "#000000",
    marginBottom: 8,
  },

  input: {
    width: "100%",
    backgroundColor: "#F0EEEE",
    border: "none",
    borderRadius: 8,
    padding: "0 14px",
    height: 40,
    marginBottom: 18,
    color: "#000000",
    boxSizing: "border-box",
    outline: "none",
  },

  botao: {
    width: "100%",
    backgroundColor: "#DC1429",
    height: 50,
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    marginTop: 8,
  },

  textoBotao: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },

  esqueceuBotao: {
    background: "none",
    border: "none",
    cursor: "pointer",
    width: "100%",
    marginTop: 18,
  },

  esqueceu: {
    textAlign: "center",
    color: "#DC1429",
    fontWeight: "bold",
    fontSize: 13,
    display: "block",
  },

  // 👇 ESTILOS NOVOS
  voltarBotao: {
    background: "none",
    border: "none",
    cursor: "pointer",
    width: "100%",
    marginTop: 10,
    padding: 0,
  },

  voltarTexto: {
    textAlign: "center",
    color: "#666",
    fontSize: 13,
    display: "block",
  },
};