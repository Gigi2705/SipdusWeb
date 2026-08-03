import React, { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "./firebaseConfig";
import logoSipdus from "../assets/sipdus_logo.png";

export default function TelaEsqueceuSenha({ setTela }) {
  const [email, setEmail] = useState("");
  const [enviado, setEnviado] = useState(false);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  const handleEnviar = async () => {
    setErro("");

    if (!email.trim()) {
      setErro("Informe seu email.");
      return;
    }

    setCarregando(true);
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setCarregando(false);
      setEnviado(true);
      setTimeout(() => {
        setEnviado(false);
        setTela("login");
      }, 3000);
    } catch (error) {
      setCarregando(false);
      // Por segurança, o Firebase às vezes não revela se o email existe ou não.
      // Mesmo assim tratamos os erros mais comuns:
      switch (error.code) {
        case "auth/invalid-email":
          setErro("Email inválido.");
          break;
        case "auth/user-not-found":
          setErro("Não encontramos uma conta com esse email.");
          break;
        default:
          setErro("Não foi possível enviar o link. Tente novamente.");
      }
    }
  };

  return (
    <div style={styles.container}>
      {/* Blobs de fundo */}
      <div style={styles.blob1}></div>
      <div style={styles.blob2}></div>

      <div style={styles.card}>
        <img src={logoSipdus} alt="Sipdus" style={styles.logo} />

        {enviado && (
          <div style={styles.notificacao}>
            <span style={styles.notificacaoTexto}>
              ✓ Link de redefinição enviado! Verifique seu e-mail.
            </span>
          </div>
        )}

        {erro && (
          <div style={styles.avisoErro}>
            <span style={styles.avisoErroTexto}>{erro}</span>
          </div>
        )}

        <div style={styles.header}>
          <button style={styles.voltarBotao} onClick={() => setTela("login")}>
            <span style={styles.voltar}>←</span>
          </button>
          <span style={styles.titulo}>Recuperar senha</span>
        </div>

        <p style={styles.descricao}>
          Informe o e-mail cadastrado e enviaremos um link para você redefinir sua senha.
        </p>

        <label style={styles.label}>Email</label>
        <input
          style={styles.input}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoCapitalize="none"
        />

        <button style={styles.botao} onClick={handleEnviar} disabled={carregando}>
          <span style={styles.textoBotao}>{carregando ? "Enviando..." : "Enviar link"}</span>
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

  header: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },

  voltarBotao: {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: 0,
  },

  voltar: {
    fontSize: 20,
    color: "#DC1429",
  },

  titulo: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#000000",
  },

  descricao: {
    fontSize: 13,
    color: "#666666",
    lineHeight: "20px",
    marginBottom: 24,
    marginTop: 0,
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
    marginBottom: 28,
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
};