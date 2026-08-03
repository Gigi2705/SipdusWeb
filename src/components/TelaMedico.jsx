import React, { useState, useEffect, useMemo } from "react";
import { ref, onValue } from "firebase/database";
import { database } from "./firebaseConfig";

// ==========================================================================
// ASSUNÇÕES SOBRE O BANCO (ajuste se os nomes reais forem diferentes):
// - usuarios/{uid}  -> { nome, idade, email }   (todo registro em "usuarios"
//   é tratado como paciente; médicos ficam em "medicos/{uid}" à parte)
// - leituras/{id}   -> { usuario_id, timestamp, data_hora, bpm, glicemia, spo2 }
// Se "usuarios" tiver outros nomes de campo (ex: idade não existir, ou for
// "data_nascimento"), ajuste só a função `pacientes` abaixo — o resto do
// componente não precisa mudar.
// ==========================================================================

function IconVoltar({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconChevron({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconFechar({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconEmail({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M3 7l9 6 9-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ---------- helpers ----------
const CORES_AVATAR = ["#24C1D8", "#DC1429", "#185FA5", "#854F0B"];

function corPorUid(uid) {
  let soma = 0;
  for (let i = 0; i < uid.length; i++) soma += uid.charCodeAt(i);
  return CORES_AVATAR[soma % CORES_AVATAR.length];
}

function iniciaisPorNome(nome) {
  if (!nome) return "??";
  const partes = nome.trim().split(" ").filter(Boolean);
  const primeira = partes[0]?.[0] || "";
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : "";
  return (primeira + ultima).toUpperCase();
}

const spo2Ok = (v) => typeof v === "number" && v >= 95;
const bpmOk = (v) => typeof v === "number" && v >= 60 && v <= 100;
const glicemiaOk = (v) => typeof v === "number" && v >= 70 && v <= 99;

export default function TelaMedico({ setTela, onSelecionarPaciente }) {
  const [pacienteSelecionado, setPacienteSelecionado] = useState(null);
  const [usuarios, setUsuarios] = useState(null); // null = ainda carregando
  const [leituras, setLeituras] = useState({});
  const [erro, setErro] = useState("");
  const [emailCopiado, setEmailCopiado] = useState(false);

  useEffect(() => {
    const usuariosRef = ref(database, "usuarios");
    const cancelarUsuarios = onValue(
      usuariosRef,
      (snap) => setUsuarios(snap.val() || {}),
      () => setErro("Não foi possível carregar os pacientes. Verifique as regras do Realtime Database.")
    );

    const leiturasRef = ref(database, "leituras");
    const cancelarLeituras = onValue(leiturasRef, (snap) => setLeituras(snap.val() || {}));

    return () => {
      cancelarUsuarios();
      cancelarLeituras();
    };
  }, []);

  // junta usuarios + última leitura de cada um em uma lista pronta pra exibir
  const pacientes = useMemo(() => {
    if (!usuarios) return [];

    const porUsuario = {};
    Object.values(leituras).forEach((l) => {
      if (!l.usuario_id) return;
      if (!porUsuario[l.usuario_id]) porUsuario[l.usuario_id] = [];
      porUsuario[l.usuario_id].push(l);
    });
    Object.values(porUsuario).forEach((lista) =>
      lista.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))
    );

    return Object.entries(usuarios).map(([uid, dados]) => {
      const ultima = porUsuario[uid]?.[0];
      const okSpo2 = ultima ? spo2Ok(ultima.spo2) : true;
      const okBpm = ultima ? bpmOk(ultima.bpm) : true;
      const okGlicemia = ultima ? glicemiaOk(ultima.glicemia) : true;
      const statusOk = okSpo2 && okBpm && okGlicemia;

      return {
        id: uid,
        nome: dados.nome || "Paciente sem nome",
        idade: dados.idade ?? "--",
        iniciais: iniciaisPorNome(dados.nome),
        corAvatar: corPorUid(uid),
        status: statusOk ? "Normal" : "Atenção",
        statusOk,
        ultimaAtt: ultima ? ultima.data_hora : "Sem leituras registradas",
        email: dados.email || "",
        metricas: ultima
          ? [
              { label: "SpO²", valor: `${ultima.spo2}%`, ok: okSpo2 },
              { label: "BPM", valor: `${ultima.bpm}`, ok: okBpm },
              { label: "Glicemia", valor: `${ultima.glicemia} mg/dL`, ok: okGlicemia },
            ]
          : [],
      };
    });
  }, [usuarios, leituras]);

  const totalAlertas = pacientes.filter((p) => !p.statusOk).length;

  const pacientesOrdenados = [...pacientes].sort((a, b) => {
    if (a.statusOk === b.statusOk) return 0;
    return a.statusOk ? 1 : -1;
  });

  const abrirPaciente = (p) => {
    setPacienteSelecionado(p);
    setEmailCopiado(false);
    onSelecionarPaciente && onSelecionarPaciente(p.id);
  };

  const verHistoricoCompleto = () => {
    setTela && setTela("paciente");
  };

  const fecharModal = () => setPacienteSelecionado(null);

  const handleCopiarEmail = async () => {
    if (!pacienteSelecionado?.email) return;
    try {
      await navigator.clipboard.writeText(pacienteSelecionado.email);
      setEmailCopiado(true);
      setTimeout(() => setEmailCopiado(false), 2000);
    } catch {
      // clipboard pode falhar em contexto não seguro (http) — sem problema,
      // o email já está visível na tela pra copiar manualmente
    }
  };

  return (
    <div style={styles.container}>
      <style>{`
        .linha-paciente:hover { box-shadow: 0px 8px 24px rgba(0,0,0,0.10); transform: translateY(-1px); }
        .voltar-btn:hover { background-color: #f1f5f9; }
        .fechar-btn:hover { background-color: #f1f5f9; }
        .historico-btn:hover { opacity: 0.9; }
      `}</style>

      <div style={styles.blob1}></div>
      <div style={styles.blob2}></div>

      <div style={styles.header}>
        <div style={styles.headerConteudo}>
          <div style={styles.headerEsquerda}>
            <button className="voltar-btn" style={styles.voltarBtn} onClick={() => setTela("inicio")}>
              <IconVoltar size={16} />
              <span style={styles.voltarTexto}>Voltar ao site</span>
            </button>

            <div style={styles.headerDivisor}></div>

            <div>
              <p style={styles.topNome}>Pacientes</p>
              <p style={styles.topSub}>
                {usuarios === null
                  ? "Carregando pacientes..."
                  : `${pacientes.length} pacientes monitorados`}
                {totalAlertas > 0 && <span style={styles.subAlerta}> · {totalAlertas} em atenção</span>}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div style={styles.conteudo}>
        {erro && <div style={styles.avisoErro}>{erro}</div>}

        {usuarios === null && !erro && <p style={styles.avisoCarregando}>Carregando pacientes...</p>}

        {usuarios !== null && pacientes.length === 0 && !erro && (
          <p style={styles.avisoCarregando}>Nenhum paciente cadastrado ainda.</p>
        )}

        <div style={styles.listaPacientes}>
          {pacientesOrdenados.map((p) => (
            <button
              key={p.id}
              className="linha-paciente"
              style={{ ...styles.linha, ...(p.statusOk ? {} : styles.linhaAlerta) }}
              onClick={() => abrirPaciente(p)}
            >
              <div style={styles.pacienteInfo}>
                <div style={{ ...styles.avatarPaciente, backgroundColor: p.corAvatar }}>
                  <span style={styles.avatarPacienteTexto}>{p.iniciais}</span>
                </div>
                <div style={styles.nomeIdadeWrap}>
                  <p style={styles.nomePaciente}>{p.nome}</p>
                  <p style={styles.idadePaciente}>{p.idade} anos</p>
                </div>
              </div>

              <div style={styles.metricasRowLista}>
                {p.metricas.length === 0 ? (
                  <p style={styles.semLeituraTexto}>Sem leituras ainda</p>
                ) : (
                  p.metricas.map((m, j) => (
                    <div key={j} style={styles.metricaItemLista}>
                      <p style={styles.metricaLabel}>{m.label}</p>
                      <p style={{ ...styles.metricaValor, color: m.ok ? "#000000" : "#c62828" }}>{m.valor}</p>
                    </div>
                  ))
                )}
              </div>

              <p style={styles.ultimaAttLista}>{p.ultimaAtt}</p>

              <div style={{ ...styles.badge, backgroundColor: p.statusOk ? "#e6f4ea" : "#fdeaea" }}>
                <span style={{ ...styles.badgeTexto, color: p.statusOk ? "#1e7e34" : "#c62828" }}>{p.status}</span>
              </div>

              <IconChevron size={18} />
            </button>
          ))}
        </div>
      </div>

      {pacienteSelecionado && (
        <div style={styles.overlay} onClick={fecharModal}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalTopo}>
              <div style={styles.pacienteInfo}>
                <div
                  style={{
                    ...styles.avatarPaciente,
                    width: 56,
                    height: 56,
                    borderRadius: 28,
                    backgroundColor: pacienteSelecionado.corAvatar,
                  }}
                >
                  <span style={{ ...styles.avatarPacienteTexto, fontSize: 18 }}>{pacienteSelecionado.iniciais}</span>
                </div>
                <div>
                  <p style={{ ...styles.nomePaciente, fontSize: 18 }}>{pacienteSelecionado.nome}</p>
                  <p style={styles.idadePaciente}>{pacienteSelecionado.idade} anos</p>
                </div>
              </div>

              <button className="fechar-btn" style={styles.fecharBtn} onClick={fecharModal}>
                <IconFechar size={18} />
              </button>
            </div>

            <div
              style={{
                ...styles.badge,
                marginTop: 16,
                backgroundColor: pacienteSelecionado.statusOk ? "#e6f4ea" : "#fdeaea",
              }}
            >
              <span style={{ ...styles.badgeTexto, color: pacienteSelecionado.statusOk ? "#1e7e34" : "#c62828" }}>
                {pacienteSelecionado.status}
              </span>
            </div>

            <div style={styles.divider}></div>

            {pacienteSelecionado.metricas.length === 0 ? (
              <p style={styles.semLeituraTexto}>Este paciente ainda não tem leituras registradas.</p>
            ) : (
              <div style={styles.metricasModal}>
                {pacienteSelecionado.metricas.map((m, j) => (
                  <div key={j} style={styles.metricaCardModal}>
                    <p style={styles.metricaLabel}>{m.label}</p>
                    <p style={{ ...styles.metricaValorModal, color: m.ok ? "#000000" : "#c62828" }}>{m.valor}</p>
                  </div>
                ))}
              </div>
            )}

            <p style={styles.ultimaAtt}>Atualizado {pacienteSelecionado.ultimaAtt}</p>

            <div style={styles.divider}></div>

            <div style={styles.acoesModal}>
              <button className="historico-btn" style={styles.historicoBtn} onClick={verHistoricoCompleto}>
                Ver histórico completo
              </button>

              {pacienteSelecionado.email && (
                <div style={styles.contatoCard}>
                  <p style={styles.contatoLabel}>Email para contato</p>
                  <div style={styles.contatoLinha}>
                    <span style={styles.contatoEmail}>{pacienteSelecionado.email}</span>
                    <button style={styles.copiarBtn} onClick={handleCopiarEmail}>
                      {emailCopiado ? "Copiado ✓" : "Copiar"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { position: "relative", minHeight: "100vh", width: "100%", backgroundColor: "#f7f9fc", overflowY: "auto", overflowX: "hidden", fontFamily: "'Hanken Grotesk', sans-serif" },
  blob1: { position: "absolute", width: 560, height: 560, borderRadius: "50%", filter: "blur(110px)", opacity: 0.15, background: "#24C1D8", top: -160, left: -160, zIndex: 0 },
  blob2: { position: "absolute", width: 620, height: 620, borderRadius: "50%", filter: "blur(110px)", opacity: 0.15, background: "#DC1429", bottom: -200, right: -180, zIndex: 0 },
  header: { position: "relative", zIndex: 2, backgroundColor: "#ffffff", boxShadow: "0px 2px 16px rgba(0,0,0,0.06)" },
  headerConteudo: { maxWidth: 1120, margin: "0 auto", padding: "20px 40px", boxSizing: "border-box", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  headerEsquerda: { display: "flex", flexDirection: "row", alignItems: "center", gap: 20 },
  voltarBtn: { display: "flex", flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "transparent", border: "1px solid #e2e8f0", borderRadius: 8, padding: "8px 12px", cursor: "pointer", color: "#333", transition: "background-color 0.15s ease" },
  voltarTexto: { fontSize: 13, fontWeight: 600 },
  headerDivisor: { width: 1, height: 32, backgroundColor: "#eee" },
  topNome: { fontSize: 26, fontWeight: "bold", color: "#000000", margin: 0 },
  topSub: { fontSize: 13, color: "#666666", margin: "6px 0 0 0" },
  subAlerta: { color: "#c62828", fontWeight: "600" },
  avatarBtn: { width: 48, height: 48, borderRadius: 24, backgroundColor: "#24C1D8", border: "none", cursor: "pointer", display: "flex", justifyContent: "center", alignItems: "center", flexShrink: 0 },
  avatarTexto: { color: "#fff", fontWeight: "bold", fontSize: 15 },
  conteudo: { position: "relative", zIndex: 1, maxWidth: 1120, margin: "0 auto", padding: "36px 40px 56px 40px", boxSizing: "border-box" },
  avisoCarregando: { fontSize: 14, color: "#888", padding: "20px 4px" },
  avisoErro: { fontSize: 14, color: "#c62828", backgroundColor: "#fdeaea", borderRadius: 10, padding: "12px 16px", marginBottom: 16 },
  listaPacientes: { display: "flex", flexDirection: "column", gap: 12 },
  linha: { display: "flex", flexDirection: "row", alignItems: "center", gap: 20, backgroundColor: "#fff", borderRadius: 14, boxShadow: "0px 2px 12px rgba(0,0,0,0.05)", padding: "14px 20px", boxSizing: "border-box", width: "100%", textAlign: "left", border: "1px solid transparent", cursor: "pointer", transition: "transform 0.15s ease, box-shadow 0.15s ease", fontFamily: "inherit" },
  linhaAlerta: { border: "1px solid #f3c4c4", backgroundColor: "#fffafa" },
  pacienteInfo: { display: "flex", flexDirection: "row", alignItems: "center", gap: 12, flexShrink: 0, width: 220 },
  nomeIdadeWrap: { minWidth: 0 },
  avatarPaciente: { width: 44, height: 44, borderRadius: 22, display: "flex", justifyContent: "center", alignItems: "center", flexShrink: 0 },
  avatarPacienteTexto: { color: "#fff", fontWeight: "bold", fontSize: 14 },
  nomePaciente: { fontSize: 15, fontWeight: "600", color: "#000000", margin: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  idadePaciente: { fontSize: 12, color: "#888888", margin: "2px 0 0 0" },
  metricasRowLista: { display: "flex", flexDirection: "row", gap: 28, flex: 1, alignItems: "center" },
  semLeituraTexto: { fontSize: 12, color: "#aaaaaa", fontStyle: "italic", margin: 0 },
  metricaItemLista: { minWidth: 70 },
  badge: { display: "inline-block", padding: "3px 10px", borderRadius: 20, flexShrink: 0 },
  badgeTexto: { fontSize: 11, fontWeight: "bold", whiteSpace: "nowrap" },
  divider: { height: 1, backgroundColor: "#eee", margin: "16px 0" },
  metricaLabel: { fontSize: 11, color: "#888888", margin: 0 },
  metricaValor: { fontSize: 14, fontWeight: "bold", margin: "3px 0 0 0" },
  ultimaAtt: { fontSize: 11, color: "#aaaaaa", margin: "14px 0 0 0" },
  ultimaAttLista: { fontSize: 11, color: "#aaaaaa", margin: 0, flexShrink: 0, width: 140 },
  overlay: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.4)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 50, padding: 20, boxSizing: "border-box" },
  modal: { backgroundColor: "#fff", borderRadius: 20, padding: 28, boxSizing: "border-box", width: "100%", maxWidth: 420, boxShadow: "0px 20px 60px rgba(0,0,0,0.25)" },
  modalTopo: { display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  fecharBtn: { background: "none", border: "none", cursor: "pointer", color: "#666", padding: 6, borderRadius: 8, display: "flex", transition: "background-color 0.15s ease" },
  metricasModal: { display: "flex", flexDirection: "row", justifyContent: "space-between", gap: 10, marginBottom: 8 },
  metricaCardModal: { flex: 1, backgroundColor: "#f7f9fc", borderRadius: 12, padding: "10px 12px" },
  metricaValorModal: { fontSize: 16, fontWeight: "bold", margin: "3px 0 0 0" },
  acoesModal: { display: "flex", flexDirection: "column", gap: 10 },
  historicoBtn: { backgroundColor: "#f7f9fc", border: "1px solid #e2e8f0", borderRadius: 10, padding: "12px 16px", textAlign: "center", cursor: "pointer", color: "#185FA5", fontWeight: 700, fontSize: 14, fontFamily: "inherit", transition: "opacity 0.15s ease" },
  contatoCard: { backgroundColor: "#f7f9fc", borderRadius: 10, padding: "12px 14px" },
  contatoLabel: { fontSize: 11, color: "#888888", margin: "0 0 6px 0", fontWeight: 600 },
  contatoLinha: { display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10 },
  contatoEmail: { fontSize: 13, color: "#000", fontWeight: 600, wordBreak: "break-all" },
  copiarBtn: { flexShrink: 0, backgroundColor: "#24C1D8", border: "none", borderRadius: 8, padding: "6px 12px", color: "#fff", fontWeight: 700, fontSize: 12, cursor: "pointer", fontFamily: "inherit" },
};