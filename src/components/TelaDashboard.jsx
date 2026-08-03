import React, { useState, useEffect, useMemo } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { ref, onValue } from "firebase/database";
import { auth, database } from "./firebaseConfig";

// ==========================================================================
// ASSUNÇÕES SOBRE O BANCO (ajuste se os nomes reais forem diferentes):
// - usuarios/{uid} -> { nome, ... }
// - leituras/{id}  -> { usuario_id, timestamp, data_hora, bpm, glicemia, spo2 }
//   Como só existe leitura em jejum (não há registro de pós-prandial), o
//   card de Glicemia usa a mesma faixa de referência em jejum (70–99 mg/dL)
//   usada no resto do app, em vez da faixa "70–130 mg/dL" do mock original.
// ==========================================================================

function iniciaisPorNome(nome) {
  if (!nome) return "--";
  const partes = nome.trim().split(" ").filter(Boolean);
  const primeira = partes[0]?.[0] || "";
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : "";
  return (primeira + ultima).toUpperCase();
}

export default function TelaDashboard({ setTela }) {
  const [uid, setUid] = useState(null);
  const [dadosUsuario, setDadosUsuario] = useState(null);
  const [leituras, setLeituras] = useState({});
  const [dadosMedico, setDadosMedico] = useState(null); // null = ainda não buscou / não tem médico
  const [erro, setErro] = useState("");

  // descobre quem está logado
  useEffect(() => {
    const cancelar = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUid(user.uid);
      } else {
        setErro("Você precisa entrar novamente.");
        setTela && setTela("login");
      }
    });
    return () => cancelar();
  }, [setTela]);

  // busca os dados assim que souber quem é o usuário
  useEffect(() => {
    if (!uid) return;

    const usuarioRef = ref(database, `usuarios/${uid}`);
    const cancelarUsuario = onValue(
      usuarioRef,
      (snap) => setDadosUsuario(snap.val() || {}),
      () => setErro("Não foi possível carregar seus dados.")
    );

    const leiturasRef = ref(database, "leituras");
    const cancelarLeituras = onValue(leiturasRef, (snap) => setLeituras(snap.val() || {}));

    return () => {
      cancelarUsuario();
      cancelarLeituras();
    };
  }, [uid]);

  // busca os dados do médico responsável assim que souber quem é (medico_id)
  useEffect(() => {
    const medicoId = dadosUsuario?.medico_id;
    if (!medicoId) {
      setDadosMedico(dadosUsuario ? false : null); // false = paciente não tem médico vinculado
      return;
    }
    const medicoRef = ref(database, `medicos_publicos/${medicoId}`);
    const cancelar = onValue(medicoRef, (snap) => setDadosMedico(snap.val() || false));
    return () => cancelar();
  }, [dadosUsuario]);

  const leiturasDoUsuario = useMemo(() => {
    return Object.values(leituras)
      .filter((l) => l.usuario_id === uid)
      .sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0));
  }, [leituras, uid]);

  const ultima = leiturasDoUsuario[leiturasDoUsuario.length - 1];

  const minMax = (campo) => {
    const valores = leiturasDoUsuario.map((l) => l[campo]).filter((v) => typeof v === "number");
    if (valores.length === 0) return { min: null, max: null };
    return { min: Math.min(...valores), max: Math.max(...valores) };
  };

  const metricas = useMemo(() => {
    if (!ultima) return [];

    const spo2MinMax = minMax("spo2");
    const bpmMinMax = minMax("bpm");
    const glicemiaMinMax = minMax("glicemia");

    return [
      {
        titulo: "Saturação de oxigênio",
        sigla: "SpO²",
        valor: ultima.spo2,
        unidade: "%",
        referencia: "95 – 100%",
        statusOk: ultima.spo2 >= 95,
        cor: "#185FA5",
        fundo: "#e6f1fb",
        icone: "💨",
        extras: [
          { label: "Mínima", valor: spo2MinMax.min !== null ? `${spo2MinMax.min}%` : "--" },
          { label: "Máxima", valor: spo2MinMax.max !== null ? `${spo2MinMax.max}%` : "--" },
        ],
      },
      {
        titulo: "Frequência cardíaca",
        sigla: "BPM",
        valor: ultima.bpm,
        unidade: " bpm",
        referencia: "60 – 100 bpm",
        statusOk: ultima.bpm >= 60 && ultima.bpm <= 100,
        cor: "#DC1429",
        fundo: "#fcebeb",
        icone: "♥",
        extras: [
          { label: "Mínima", valor: bpmMinMax.min !== null ? `${bpmMinMax.min} bpm` : "--" },
          { label: "Máxima", valor: bpmMinMax.max !== null ? `${bpmMinMax.max} bpm` : "--" },
        ],
      },
      {
        titulo: "Glicemia em jejum",
        sigla: "mg/dL",
        valor: ultima.glicemia,
        unidade: " mg/dL",
        referencia: "70 – 99 mg/dL",
        statusOk: ultima.glicemia >= 70 && ultima.glicemia <= 99,
        cor: "#854F0B",
        fundo: "#faeeda",
        icone: "💧",
        extras: [
          { label: "Mínima", valor: glicemiaMinMax.min !== null ? `${glicemiaMinMax.min} mg/dL` : "--" },
          { label: "Máxima", valor: glicemiaMinMax.max !== null ? `${glicemiaMinMax.max} mg/dL` : "--" },
        ],
      },
    ].map((m) => ({ ...m, status: m.statusOk ? "Normal" : "Atenção" }));
  }, [ultima]);

  const nomeUsuario = dadosUsuario?.nome || "";
  const primeiroNome = nomeUsuario.split(" ")[0] || "";

  return (
    <div style={styles.container}>
      <style>{`
        .grid-metricas {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        @media (max-width: 900px) {
          .grid-metricas { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 620px) {
          .grid-metricas { grid-template-columns: 1fr; }
        }
      `}</style>

      <div style={styles.blob1}></div>
      <div style={styles.blob2}></div>

      <div style={styles.header}>
        <div style={styles.headerConteudo}>
          <div>
            <p style={styles.topNome}>Olá{primeiroNome ? `, ${primeiroNome}` : ""}</p>
            <p style={styles.topSub}>Monitoramento em tempo real</p>
          </div>
          <button style={styles.avatarBtn}>
            <span style={styles.avatarTexto}>{iniciaisPorNome(nomeUsuario)}</span>
          </button>
        </div>
      </div>

      <div style={styles.conteudo}>
        {erro && <div style={styles.avisoErro}>{erro}</div>}

        {dadosUsuario === null && !erro && <p style={styles.avisoCarregando}>Carregando suas medições...</p>}

        {dadosUsuario !== null && !ultima && !erro && (
          <p style={styles.avisoCarregando}>Você ainda não tem nenhuma medição registrada.</p>
        )}

        {dadosUsuario !== null && (
          <div style={styles.medicoCard}>
            <p style={styles.medicoLabel}>Médico responsável</p>
            {dadosMedico === null && <p style={styles.medicoTexto}>Carregando...</p>}
            {dadosMedico === false && (
              <p style={styles.medicoTexto}>Nenhum médico vinculado à sua conta ainda.</p>
            )}
            {dadosMedico && (
              <>
                <p style={styles.medicoNome}>{dadosMedico.nome}</p>
                <p style={styles.medicoTexto}>{dadosMedico.email}</p>
              </>
            )}
          </div>
        )}

        {ultima && (
          <>
            <div className="grid-metricas">
              {metricas.map((m, i) => (
                <div key={i} style={styles.card}>
                  <div style={styles.cardHeader}>
                    <div style={{ ...styles.iconBox, backgroundColor: m.fundo }}>
                      <span style={{ fontSize: 20, color: m.cor }}>{m.icone}</span>
                    </div>
                    <div>
                      <p style={styles.cardTitulo}>{m.titulo}</p>
                      <p style={styles.cardSigla}>{m.sigla}</p>
                    </div>
                  </div>

                  <div style={styles.cardRow}>
                    <div>
                      <p style={{ ...styles.cardValor, color: m.cor }}>
                        {m.valor}
                        <span style={styles.cardUnidade}>{m.unidade}</span>
                      </p>
                      <div style={{ ...styles.badge, backgroundColor: m.statusOk ? "#e6f4ea" : "#fff3e0" }}>
                        <span style={{ ...styles.badgeTexto, color: m.statusOk ? "#1e7e34" : "#e65100" }}>
                          {m.status}
                        </span>
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <p style={styles.refLabel}>Referência</p>
                      <p style={styles.refValor}>{m.referencia}</p>
                    </div>
                  </div>

                  <div style={styles.divider}></div>

                  <div style={styles.miniGrid}>
                    {m.extras.map((e, j) => (
                      <div key={j} style={styles.miniCard}>
                        <p style={styles.miniLabel}>{e.label}</p>
                        <p style={{ ...styles.miniValor, color: m.cor }}>{e.valor}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <p style={styles.ultimaAtt}>Última atualização: {ultima.data_hora}</p>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    position: "relative",
    height: "100vh",
    width: "100%",
    backgroundColor: "#f7f9fc",
    overflow: "hidden",
    fontFamily: "'Hanken Grotesk', sans-serif",
  },
  blob1: { position: "absolute", width: 560, height: 560, borderRadius: "50%", filter: "blur(110px)", opacity: 0.15, background: "#24C1D8", top: -160, left: -160, zIndex: 0 },
  blob2: { position: "absolute", width: 620, height: 620, borderRadius: "50%", filter: "blur(110px)", opacity: 0.15, background: "#DC1429", bottom: -200, right: -180, zIndex: 0 },
  conteudo: { position: "relative", zIndex: 1, maxWidth: 1120, margin: "0 auto", padding: "36px 40px 40px 40px", boxSizing: "border-box", overflowY: "auto", height: "calc(100vh - 96px)" },
  avisoCarregando: { fontSize: 14, color: "#888", padding: "12px 4px" },
  avisoErro: { fontSize: 14, color: "#c62828", backgroundColor: "#fdeaea", borderRadius: 10, padding: "12px 16px", marginBottom: 16 },
  medicoCard: { backgroundColor: "#fff", borderRadius: 14, boxShadow: "0px 2px 12px rgba(0,0,0,0.05)", padding: "16px 20px", marginBottom: 24, boxSizing: "border-box" },
  medicoLabel: { fontSize: 12, color: "#888888", margin: "0 0 6px 0", fontWeight: 600 },
  medicoNome: { fontSize: 16, fontWeight: "bold", color: "#000", margin: 0 },
  medicoTexto: { fontSize: 13, color: "#666", margin: "2px 0 0 0" },
  header: { position: "relative", zIndex: 2, backgroundColor: "#ffffff", boxShadow: "0px 2px 16px rgba(0,0,0,0.06)" },
  headerConteudo: { maxWidth: 1120, margin: "0 auto", padding: "24px 40px", boxSizing: "border-box", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  topNome: { fontSize: 30, fontWeight: "bold", color: "#000000", margin: 0 },
  topSub: { fontSize: 14, color: "#666666", margin: "6px 0 0 0" },
  avatarBtn: { width: 56, height: 56, borderRadius: 28, backgroundColor: "#24C1D8", border: "none", cursor: "pointer", display: "flex", justifyContent: "center", alignItems: "center" },
  avatarTexto: { color: "#fff", fontWeight: "bold", fontSize: 17 },
  card: { backgroundColor: "#fff", borderRadius: 18, boxShadow: "0px 4px 20px rgba(0,0,0,0.06)", padding: 28, boxSizing: "border-box", minWidth: 0 },
  cardHeader: { display: "flex", flexDirection: "row", alignItems: "center", gap: 14, marginBottom: 20 },
  iconBox: { width: 52, height: 52, borderRadius: 14, display: "flex", justifyContent: "center", alignItems: "center", flexShrink: 0 },
  cardTitulo: { fontSize: 16, color: "#000000", fontWeight: "600", margin: 0 },
  cardSigla: { fontSize: 12, color: "#888888", margin: "3px 0 0 0" },
  cardRow: { display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end" },
  cardValor: { fontSize: 44, fontWeight: "bold", lineHeight: "48px", margin: 0 },
  cardUnidade: { fontSize: 16, fontWeight: "400", color: "#888888" },
  badge: { display: "inline-block", padding: "4px 12px", borderRadius: 20, marginTop: 10 },
  badgeTexto: { fontSize: 12, fontWeight: "bold" },
  refLabel: { fontSize: 12, color: "#888888", margin: 0 },
  refValor: { fontSize: 13, color: "#000000", margin: "3px 0 0 0" },
  divider: { height: 1, backgroundColor: "#eee", margin: "18px 0" },
  miniGrid: { display: "flex", flexDirection: "row", gap: 12 },
  miniCard: { flex: 1, backgroundColor: "#F7F7F8", borderRadius: 10, padding: 14, boxSizing: "border-box" },
  miniLabel: { fontSize: 12, color: "#888888", margin: 0 },
  miniValor: { fontSize: 18, fontWeight: "bold", margin: "3px 0 0 0" },
  ultimaAtt: { textAlign: "center", color: "#888888", fontSize: 12, marginTop: 28 },
};