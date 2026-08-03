import React, { useState, useEffect, useMemo } from "react";
import { ref, onValue } from "firebase/database";
import { database } from "./firebaseConfig";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceArea,
} from "recharts";

// ==========================================================================
// ASSUNÇÕES SOBRE O BANCO (ajuste se os nomes reais forem diferentes):
// - usuarios/{uid}    -> { nome, idade, email, horario_jejum? }
//   "horario_jejum" ainda não tem local confirmado no banco — se vocês
//   decidirem salvar em outro node (ex: configuracoes/{uid}), troca só a
//   leitura de `dadosUsuario.horario_jejum` mais abaixo.
// - leituras/{id}     -> { usuario_id, timestamp, data_hora, bpm, glicemia, spo2 }
//   Toda leitura é tratada como medição de jejum (conforme combinado).
// - refeicoes/{id}    -> { usuario_id, data_hora, itens: [{ nome, energia, ... }] }
//   Não existe campo "tipo" (café da manhã/almoço/jantar) no banco real —
//   o rótulo de cada refeição abaixo é estimado pelo horário (heurística).
// ==========================================================================

function IconVoltar({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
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
function IconGota({ size = 16, color = "#24C1D8" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2c4 5 7 8.5 7 12.2A7 7 0 1 1 5 14.2C5 10.5 8 7 12 2z" fill={color} />
    </svg>
  );
}
function IconRelogio({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconRefeicao({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M7 3v7a2 2 0 0 0 4 0V3M9 10v11M17 3c-1.5 0-3 1.5-3 4s1.5 5 3 5 3-2 3-5-1.5-4-3-4zM17 12v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconCheck({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M4 12l6 6L20 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconAlerta({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 3l10 18H2L12 3z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M12 10v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="17" r="1" fill="currentColor" />
    </svg>
  );
}

// ---------- helpers de data (formato salvo: "dd/mm/aaaa hh:mm:ss") ----------
function partesDataHora(dataHoraStr) {
  if (!dataHoraStr) return null;
  const [dataParte, horaParte] = dataHoraStr.split(" ");
  return { dataParte, horaParte: horaParte || "--:--" };
}

function paraDate(dataHoraStr) {
  const partes = partesDataHora(dataHoraStr);
  if (!partes) return null;
  const [dia, mes, ano] = partes.dataParte.split("/").map(Number);
  const [h, m, s] = (partes.horaParte || "0:0:0").split(":").map(Number);
  return new Date(ano, (mes || 1) - 1, dia, h || 0, m || 0, s || 0);
}

function dataCurta(dataHoraStr) {
  const partes = partesDataHora(dataHoraStr);
  if (!partes) return "--/--";
  const [dia, mes] = partes.dataParte.split("/");
  return `${dia}/${mes}`;
}

function rotuloDoDia(dataParte) {
  const hoje = new Date();
  const ontem = new Date();
  ontem.setDate(hoje.getDate() - 1);
  const fmt = (d) =>
    `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;

  if (dataParte === fmt(hoje)) return `Hoje, ${dataParte.slice(0, 5)}`;
  if (dataParte === fmt(ontem)) return `Ontem, ${dataParte.slice(0, 5)}`;
  return dataParte.slice(0, 5);
}

function tipoRefeicaoPorHora(hora) {
  const h = Number((hora || "0").split(":")[0]);
  if (h < 11) return "Café da manhã";
  if (h < 16) return "Almoço";
  if (h < 19) return "Lanche";
  return "Jantar";
}

// faixa de referência para glicemia em jejum (mg/dL)
const FAIXA_NORMAL = { min: 70, max: 99 };

function classificarGlicemia(valor) {
  if (valor < FAIXA_NORMAL.min) return { label: "Baixa", cor: "#c62828" };
  if (valor > FAIXA_NORMAL.max) return { label: "Alta", cor: "#c62828" };
  return { label: "Normal", cor: "#1e7e34" };
}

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

export default function TelaPaciente({ pacienteId, setTela }) {
  const [abaAtiva, setAbaAtiva] = useState("glicemia"); // "glicemia" | "refeicoes"
  const [dadosUsuario, setDadosUsuario] = useState(null); // null = carregando
  const [leituras, setLeituras] = useState({});
  const [refeicoes, setRefeicoes] = useState({});
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (!pacienteId) return;

    const usuarioRef = ref(database, `usuarios/${pacienteId}`);
    const cancelarUsuario = onValue(
      usuarioRef,
      (snap) => setDadosUsuario(snap.val() || {}),
      () => setErro("Não foi possível carregar os dados do paciente.")
    );

    const leiturasRef = ref(database, "leituras");
    const cancelarLeituras = onValue(leiturasRef, (snap) => setLeituras(snap.val() || {}));

    const refeicoesRef = ref(database, "refeicoes");
    const cancelarRefeicoes = onValue(refeicoesRef, (snap) => setRefeicoes(snap.val() || {}));

    return () => {
      cancelarUsuario();
      cancelarLeituras();
      cancelarRefeicoes();
    };
  }, [pacienteId]);

  // leituras deste paciente, mais antiga -> mais recente, últimas 14
  const glicemiaJejum14dias = useMemo(() => {
    const doPaciente = Object.values(leituras)
      .filter((l) => l.usuario_id === pacienteId && typeof l.glicemia === "number")
      .sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0));

    const ultimas14 = doPaciente.slice(-14);

    return ultimas14.map((l) => ({
      data: dataCurta(l.data_hora),
      valor: l.glicemia,
      hora: partesDataHora(l.data_hora)?.horaParte?.slice(0, 5) || "--:--",
    }));
  }, [leituras, pacienteId]);

  // refeições deste paciente, agrupadas por dia, últimos 7 dias com registro
  const refeicoesSemana = useMemo(() => {
    const doPaciente = Object.values(refeicoes)
      .filter((r) => r.usuario_id === pacienteId && r.data_hora)
      .sort((a, b) => paraDate(b.data_hora) - paraDate(a.data_hora));

    const grupos = {};
    doPaciente.forEach((r) => {
      const { dataParte, horaParte } = partesDataHora(r.data_hora);
      if (!grupos[dataParte]) grupos[dataParte] = [];
      const nomesItens = (r.itens || []).map((i) => i.nome).filter(Boolean).join(", ") || "Sem itens registrados";
      grupos[dataParte].push({
        hora: horaParte.slice(0, 5),
        tipo: tipoRefeicaoPorHora(horaParte),
        desc: nomesItens,
      });
    });

    return Object.entries(grupos)
      .slice(0, 7)
      .map(([dataParte, itens]) => ({ dia: rotuloDoDia(dataParte), itens }));
  }, [refeicoes, pacienteId]);

  const pacienteAtual = {
    nome: dadosUsuario?.nome || "Paciente",
    idade: dadosUsuario?.idade ?? "--",
    iniciais: iniciaisPorNome(dadosUsuario?.nome),
    corAvatar: corPorUid(pacienteId || ""),
    email: dadosUsuario?.email || "",
    horarioJejum: dadosUsuario?.horario_jejum || "Não configurado",
  };

  const ultimaLeitura = glicemiaJejum14dias[glicemiaJejum14dias.length - 1];
  const statusUltima = ultimaLeitura ? classificarGlicemia(ultimaLeitura.valor) : null;

  const mediaJejum = glicemiaJejum14dias.length
    ? Math.round(glicemiaJejum14dias.reduce((soma, d) => soma + d.valor, 0) / glicemiaJejum14dias.length)
    : null;

  // já existe leitura de hoje?
  const hojeFmt = (() => {
    const d = new Date();
    return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
  })();
  const medidoHoje = Object.values(leituras).some(
    (l) => l.usuario_id === pacienteId && partesDataHora(l.data_hora)?.dataParte === hojeFmt
  );

  const CustomDot = (props) => {
    const { cx, cy, payload } = props;
    const st = classificarGlicemia(payload.valor);
    return <circle cx={cx} cy={cy} r={4} fill={st.cor} stroke="#fff" strokeWidth={1.5} />;
  };

  return (
    <div style={styles.container}>
      <style>{`
        .voltar-btn:hover { background-color: #f1f5f9; }
        .tab-btn:hover { background-color: #f1f5f9; }
      `}</style>

      <div style={styles.blob1}></div>
      <div style={styles.blob2}></div>

      {/* HEADER */}
      <div style={styles.header}>
        <div style={styles.headerConteudo}>
          <div style={styles.headerEsquerda}>
            <button className="voltar-btn" style={styles.voltarBtn} onClick={() => setTela && setTela("medico")}>
              <IconVoltar size={16} />
              <span style={styles.voltarTexto}>Voltar aos pacientes</span>
            </button>
            <div style={styles.headerDivisor}></div>
            <div style={styles.pacienteInfoHeader}>
              <div style={{ ...styles.avatarPaciente, backgroundColor: pacienteAtual.corAvatar }}>
                <span style={styles.avatarPacienteTexto}>{pacienteAtual.iniciais}</span>
              </div>
              <div>
                <p style={styles.topNome}>{pacienteAtual.nome}</p>
                <p style={styles.topSub}>{pacienteAtual.idade} anos</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div style={styles.conteudo}>
        {erro && <div style={styles.avisoErro}>{erro}</div>}
        {dadosUsuario === null && !erro && <p style={styles.avisoCarregando}>Carregando dados do paciente...</p>}

        {dadosUsuario !== null && (
          <>
            {/* CARDS DE RESUMO */}
            <div style={styles.resumoRow}>
              <div style={styles.resumoCard}>
                <div style={styles.resumoTopo}>
                  <IconGota size={16} color="#24C1D8" />
                  <p style={styles.resumoLabel}>Glicemia em jejum (mais recente)</p>
                </div>
                {ultimaLeitura ? (
                  <>
                    <p style={{ ...styles.resumoValor, color: statusUltima.cor }}>
                      {ultimaLeitura.valor} <span style={styles.resumoUnidade}>mg/dL</span>
                    </p>
                    <p style={{ ...styles.resumoStatus, color: statusUltima.cor }}>
                      {statusUltima.label} · medido às {ultimaLeitura.hora}
                    </p>
                  </>
                ) : (
                  <p style={styles.resumoStatus}>Sem leituras registradas</p>
                )}
              </div>

              <div style={styles.resumoCard}>
                <div style={styles.resumoTopo}>
                  <IconRelogio size={16} />
                  <p style={styles.resumoLabel}>Horário de jejum configurado</p>
                </div>
                <p style={styles.resumoValor}>{pacienteAtual.horarioJejum}</p>
                <p style={{ ...styles.resumoStatus, color: medidoHoje ? "#1e7e34" : "#c62828" }}>
                  {medidoHoje ? (
                    <>
                      <IconCheck size={12} /> Medição de hoje registrada
                    </>
                  ) : (
                    <>
                      <IconAlerta size={12} /> Ainda sem medição hoje
                    </>
                  )}
                </p>
              </div>

              <div style={styles.resumoCard}>
                <div style={styles.resumoTopo}>
                  <IconGota size={16} color="#DC1429" />
                  <p style={styles.resumoLabel}>Média em jejum ({glicemiaJejum14dias.length || 0} dias)</p>
                </div>
                <p style={styles.resumoValor}>
                  {mediaJejum !== null ? (
                    <>
                      {mediaJejum} <span style={styles.resumoUnidade}>mg/dL</span>
                    </>
                  ) : (
                    "--"
                  )}
                </p>
                <p style={styles.resumoStatus}>Faixa de referência: 70–99 mg/dL</p>
              </div>
            </div>

            {/* ABAS */}
            <div style={styles.tabsRow}>
              <button
                className="tab-btn"
                style={{ ...styles.tabBtn, ...(abaAtiva === "glicemia" ? styles.tabBtnAtiva : {}) }}
                onClick={() => setAbaAtiva("glicemia")}
              >
                <IconGota size={14} color={abaAtiva === "glicemia" ? "#24C1D8" : "#888"} />
                Glicemia em jejum
              </button>
              <button
                className="tab-btn"
                style={{ ...styles.tabBtn, ...(abaAtiva === "refeicoes" ? styles.tabBtnAtiva : {}) }}
                onClick={() => setAbaAtiva("refeicoes")}
              >
                <IconRefeicao size={14} />
                Refeições da semana
              </button>
            </div>

            {/* CONTEÚDO DA ABA: GLICEMIA */}
            {abaAtiva === "glicemia" && (
              <div style={styles.card}>
                <div style={styles.cardTopo}>
                  <p style={styles.cardTitulo}>Glicemia em jejum · últimas leituras</p>
                  <p style={styles.cardSub}>Cada ponto é a medição feita no horário fixo de jejum</p>
                </div>

                {glicemiaJejum14dias.length === 0 ? (
                  <p style={styles.avisoCarregando}>Este paciente ainda não tem leituras registradas.</p>
                ) : (
                  <>
                    <div style={{ width: "100%", height: 260 }}>
                      <ResponsiveContainer>
                        <LineChart data={glicemiaJejum14dias} margin={{ top: 10, right: 20, bottom: 0, left: -10 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#eef1f5" vertical={false} />
                          <ReferenceArea y1={FAIXA_NORMAL.min} y2={FAIXA_NORMAL.max} fill="#0E7C91" fillOpacity={0.18} />
                          <XAxis dataKey="data" tick={{ fontSize: 11, fill: "#888" }} axisLine={{ stroke: "#eee" }} tickLine={false} />
                          <YAxis domain={[60, 150]} tick={{ fontSize: 11, fill: "#888" }} axisLine={false} tickLine={false} width={34} />
                          <Tooltip
                            formatter={(valor) => [`${valor} mg/dL`, "Jejum"]}
                            contentStyle={{ borderRadius: 10, border: "1px solid #eee", fontSize: 12 }}
                          />
                          <Line type="monotone" dataKey="valor" stroke="#185FA5" strokeWidth={2.4} dot={<CustomDot />} activeDot={{ r: 6 }} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>

                    <div style={styles.legendaRow}>
                      <div style={styles.legendaItem}>
                        <span style={{ ...styles.legendaBolinha, backgroundColor: "#0E7C91", opacity: 0.6 }}></span>
                        Faixa normal (70–99 mg/dL)
                      </div>
                      <div style={styles.legendaItem}>
                        <span style={{ ...styles.legendaBolinha, backgroundColor: "#c62828" }}></span>
                        Fora da faixa
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* CONTEÚDO DA ABA: REFEIÇÕES */}
            {abaAtiva === "refeicoes" && (
              <div style={styles.card}>
                <div style={styles.cardTopo}>
                  <p style={styles.cardTitulo}>Refeições registradas</p>
                  <p style={styles.cardSub}>Vindas do registro de alimentação do paciente</p>
                </div>

                {refeicoesSemana.length === 0 ? (
                  <p style={styles.avisoCarregando}>Este paciente ainda não registrou refeições.</p>
                ) : (
                  <div style={styles.refeicoesLista}>
                    {refeicoesSemana.map((dia, i) => (
                      <div key={i} style={styles.diaBloco}>
                        <p style={styles.diaTitulo}>{dia.dia}</p>
                        {dia.itens.map((item, j) => (
                          <div key={j} style={styles.refeicaoLinha}>
                            <div style={styles.refeicaoHoraWrap}>
                              <IconRelogio size={13} />
                              <span style={styles.refeicaoHora}>{item.hora}</span>
                            </div>
                            <div style={styles.refeicaoTextoWrap}>
                              <p style={styles.refeicaoTipo}>{item.tipo}</p>
                              <p style={styles.refeicaoDesc}>{item.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { position: "relative", minHeight: "100vh", width: "100%", backgroundColor: "#f7f9fc", overflowY: "auto", overflowX: "hidden", fontFamily: "'Hanken Grotesk', sans-serif" },
  blob1: { position: "absolute", width: 560, height: 560, borderRadius: "50%", filter: "blur(110px)", opacity: 0.15, background: "#24C1D8", top: -160, left: -160, zIndex: 0 },
  blob2: { position: "absolute", width: 620, height: 620, borderRadius: "50%", filter: "blur(110px)", opacity: 0.15, background: "#DC1429", bottom: -200, right: -180, zIndex: 0 },
  header: { position: "relative", zIndex: 2, backgroundColor: "#ffffff", boxShadow: "0px 2px 16px rgba(0,0,0,0.06)" },
  headerConteudo: { maxWidth: 1120, margin: "0 auto", padding: "18px 40px", boxSizing: "border-box", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 16 },
  headerEsquerda: { display: "flex", flexDirection: "row", alignItems: "center", gap: 20 },
  voltarBtn: { display: "flex", flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "transparent", border: "1px solid #e2e8f0", borderRadius: 8, padding: "8px 12px", cursor: "pointer", color: "#333", transition: "background-color 0.15s ease" },
  voltarTexto: { fontSize: 13, fontWeight: 600 },
  headerDivisor: { width: 1, height: 32, backgroundColor: "#eee" },
  pacienteInfoHeader: { display: "flex", flexDirection: "row", alignItems: "center", gap: 12 },
  avatarPaciente: { width: 40, height: 40, borderRadius: 20, display: "flex", justifyContent: "center", alignItems: "center", flexShrink: 0 },
  avatarPacienteTexto: { color: "#fff", fontWeight: "bold", fontSize: 13 },
  topNome: { fontSize: 17, fontWeight: "bold", color: "#000000", margin: 0 },
  topSub: { fontSize: 12, color: "#666666", margin: "2px 0 0 0" },
  emailBtn: { display: "flex", flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: "#24C1D8", borderRadius: 10, padding: "10px 16px", textDecoration: "none", transition: "opacity 0.15s ease", flexShrink: 0 },
  emailBtnTexto: { color: "#fff", fontWeight: "700", fontSize: 13 },
  conteudo: { position: "relative", zIndex: 1, maxWidth: 1120, margin: "0 auto", padding: "28px 40px 56px 40px", boxSizing: "border-box" },
  avisoCarregando: { fontSize: 14, color: "#888", padding: "12px 4px" },
  avisoErro: { fontSize: 14, color: "#c62828", backgroundColor: "#fdeaea", borderRadius: 10, padding: "12px 16px", marginBottom: 16 },
  resumoRow: { display: "flex", flexDirection: "row", gap: 16, marginBottom: 20, flexWrap: "wrap" },
  resumoCard: { flex: "1 1 220px", backgroundColor: "#fff", borderRadius: 14, boxShadow: "0px 2px 12px rgba(0,0,0,0.05)", padding: "16px 18px", boxSizing: "border-box" },
  resumoTopo: { display: "flex", flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 8 },
  resumoLabel: { fontSize: 12, color: "#888888", margin: 0, fontWeight: 600 },
  resumoValor: { fontSize: 24, fontWeight: "bold", color: "#000", margin: 0, display: "flex", alignItems: "baseline", gap: 6 },
  resumoUnidade: { fontSize: 12, fontWeight: 600, color: "#888" },
  resumoStatus: { fontSize: 12, color: "#888", margin: "8px 0 0 0", fontWeight: 600, display: "flex", alignItems: "center", gap: 4 },
  tabsRow: { display: "flex", flexDirection: "row", gap: 8, marginBottom: 16 },
  tabBtn: { display: "flex", flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: "9px 14px", cursor: "pointer", color: "#666", fontSize: 13, fontWeight: 600, transition: "background-color 0.15s ease", fontFamily: "inherit" },
  tabBtnAtiva: { border: "1px solid #24C1D8", color: "#000", backgroundColor: "#eafcff" },
  card: { backgroundColor: "#fff", borderRadius: 16, boxShadow: "0px 2px 12px rgba(0,0,0,0.05)", padding: "22px 24px", boxSizing: "border-box" },
  cardTopo: { marginBottom: 12 },
  cardTitulo: { fontSize: 15, fontWeight: "bold", color: "#000", margin: 0 },
  cardSub: { fontSize: 12, color: "#888", margin: "4px 0 0 0" },
  legendaRow: { display: "flex", flexDirection: "row", gap: 20, marginTop: 12, flexWrap: "wrap" },
  legendaItem: { display: "flex", flexDirection: "row", alignItems: "center", gap: 6, fontSize: 12, color: "#888" },
  legendaBolinha: { width: 9, height: 9, borderRadius: 5, display: "inline-block" },
  refeicoesLista: { display: "flex", flexDirection: "column", gap: 20 },
  diaBloco: { display: "flex", flexDirection: "column", gap: 10 },
  diaTitulo: { fontSize: 13, fontWeight: "bold", color: "#185FA5", margin: "0 0 4px 0" },
  refeicaoLinha: { display: "flex", flexDirection: "row", gap: 14, alignItems: "flex-start", backgroundColor: "#f7f9fc", borderRadius: 10, padding: "10px 14px" },
  refeicaoHoraWrap: { display: "flex", flexDirection: "row", alignItems: "center", gap: 4, color: "#888", flexShrink: 0, width: 60 },
  refeicaoHora: { fontSize: 12, fontWeight: 600 },
  refeicaoTextoWrap: { minWidth: 0 },
  refeicaoTipo: { fontSize: 13, fontWeight: "bold", color: "#000", margin: 0 },
  refeicaoDesc: { fontSize: 12, color: "#666", margin: "3px 0 0 0" },
};