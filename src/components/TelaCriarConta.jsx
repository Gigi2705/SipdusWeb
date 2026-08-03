import React, { useState, useEffect } from "react";
import { createUserWithEmailAndPassword, sendEmailVerification, signOut } from "firebase/auth";
import { ref, set, onValue } from "firebase/database";
import { auth, database } from "./firebaseConfig";

export default function TelaCriarConta({ setTela }) {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [medicoId, setMedicoId] = useState("");
  const [medicosAprovados, setMedicosAprovados] = useState({});
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState(false);
  const [carregando, setCarregando] = useState(false);

  // carrega a lista de médicos aprovados (node público, só com quem já foi aprovado)
  useEffect(() => {
    const medicosRef = ref(database, "medicos_publicos");
    const cancelar = onValue(medicosRef, (snap) => {
      setMedicosAprovados(snap.val() || {});
    });
    return () => cancelar();
  }, []);

  const handleCriarConta = async () => {
    setErro("");

    if (!nome.trim() || !idade || !email.trim() || !senha || !confirmarSenha) {
      setErro("Preencha todos os campos.");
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
    try {
      const credencial = await createUserWithEmailAndPassword(auth, email.trim(), senha);

      // manda o email de verificação
      await sendEmailVerification(credencial.user);

      // salva os dados do paciente em usuarios/{uid}
      await set(ref(database, `usuarios/${credencial.user.uid}`), {
        nome: nome.trim(),
        idade: Number(idade),
        email: email.trim(),
        medico_id: medicoId || null,
      });

      // desloga: ele só pode entrar de verdade depois de confirmar o email
      await signOut(auth);

      setCarregando(false);
      setSucesso(true);
      setTimeout(() => {
        setSucesso(false);
        setTela("login");
      }, 4000);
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
    }
  };

  return (
    <div style={styles.container}>
      {/* Blobs de fundo */}
      <div style={styles.blob1}></div>
      <div style={styles.blob2}></div>

      <div style={styles.card}>
        <div style={styles.tabs}>
          <button style={styles.tab} onClick={() => setTela("login")}>
            <span style={styles.textoTab}>Entrar</span>
          </button>

          <button style={styles.tabAtiva}>
            <span style={styles.textoTabAtiva}>Criar conta</span>
          </button>
        </div>

        {sucesso && (
          <div style={styles.notificacao}>
            <span style={styles.notificacaoTexto}>
              ✓ Conta criada! Enviamos um link de verificação para o seu email — confirme antes de entrar.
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

        <label style={styles.label}>Idade</label>
        <input
          style={styles.input}
          type="number"
          min="0"
          value={idade}
          onChange={(e) => setIdade(e.target.value)}
        />

        <label style={styles.label}>Médico responsável</label>
        <select style={styles.input} value={medicoId} onChange={(e) => setMedicoId(e.target.value)}>
          <option value="">
            {Object.keys(medicosAprovados).length === 0
              ? "Nenhum médico disponível ainda"
              : "Selecione um médico"}
          </option>
          {Object.entries(medicosAprovados).map(([uid, dados]) => (
            <option key={uid} value={uid}>
              {dados.nome} — CRM {dados.crm}/{dados.uf}
            </option>
          ))}
        </select>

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

        <button style={styles.botao} onClick={handleCriarConta} disabled={carregando}>
          <span style={styles.textoBotao}>{carregando ? "Criando..." : "Criar conta"}</span>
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

  tabs: {
    display: "flex",
    flexDirection: "row",
    backgroundColor: "#F0EEEE",
    borderRadius: 8,
    marginBottom: 24,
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
};