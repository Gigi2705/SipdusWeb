import React, { useRef, useState } from "react";
import logoSipdus from "../assets/sipdus_logo.png";
import fotoGiov from "../assets/giov.jpg";
import fotoJuliaBeck from "../assets/juliabeck.jpg";
import fotoJuliaLoca from "../assets/julialoca.jpg";
import videoTestes from "../assets/testes_sipdus.mp4";

// Ícones para dar um ar mais profissional
function IconInstagram({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="2" y="2" width="20" height="20" rx="6" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
    </svg>
  );
}

function IconMaleta({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

function IconMonitor({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  );
}

export default function Home({ setTela }) {
  const sobreRef = useRef(null);
  const integrantesRef = useRef(null);
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const scrollPara = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  const togglePlay = () => {
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const renderMembroCard = (membro) => (
    <div style={styles.membroCard} key={membro.nome}>
      <div style={styles.membroFotoWrap}>
        <div style={{ ...styles.membroFotoBloco, backgroundColor: membro.cor }} />
        <img src={membro.foto} alt={membro.alt} style={styles.membroFoto} />
      </div>

      <div style={styles.membroNomeLinha}>
        <span style={{ ...styles.membroNomePill, backgroundColor: `${membro.cor}15`, color: membro.cor }}>
          {membro.nome}
        </span>
        <a href={membro.instagram} target="_blank" rel="noopener noreferrer" style={{ ...styles.membroInstaLink, color: membro.cor }}>
          <IconInstagram size={18} />
        </a>
      </div>

      <p style={styles.membroTexto}>{membro.texto}</p>
    </div>
  );

  return (
    <div style={{ ...styles.container, ...styles.containerContent }}>
      {/* HEADER PROFISSIONAL E ACOLHEDOR */}
      <div style={styles.header}>
        <div style={styles.headerLogoWrap}>
          <a href="https://www.instagram.com/sipdus/" target="_blank" rel="noopener noreferrer" style={styles.headerInstaLink}>
            <IconInstagram size={28} />
          </a>
        </div>

        <div style={styles.menuDireita}>
          <button style={styles.menuItemBotao} onClick={() => scrollPara(integrantesRef)}>
            <span style={styles.menuItem}>Equipe</span>
          </button>
          <button style={styles.menuItemBotao} onClick={() => scrollPara(sobreRef)}>
            <span style={styles.menuItem}>Sobre</span>
          </button>
          <div style={styles.divisorVertical}></div>
          {/* BOTÕES DE AÇÃO CLÍNICA */}
          <button style={styles.botaoHeaderSecundario} onClick={() => setTela("loginmedico")}>
            <IconMaleta size={16} />
            <span style={styles.botaoHeaderSecundarioTxt}>Portal do Médico</span>
          </button>
          <button style={styles.botaoHeaderPrimario} onClick={() => setTela("login")}>
            <IconMonitor size={16} />
            <span style={styles.botaoHeaderPrimarioTxt}>Portal do Paciente</span>
          </button>
        </div>
      </div>

      {/* HERO MAIS HUMANO */}
      <div style={styles.hero}>
        <div style={styles.heroBlob1}></div>
        <div style={styles.heroBlob2}></div>
        
        <img src={logoSipdus} alt="Sipdus" style={styles.heroLogo} />
        
        <div style={styles.seloHero}>Tecnologia Não Invasiva</div>
        
        <h1 style={styles.heroTitulo}>Mais conforto para você, mais controle para o seu médico.</h1>
        <p style={styles.heroSubtitulo}>
          O Sipdus conecta pacientes e profissionais da saúde para um acompanhamento glicêmico contínuo, seguro e sem dor.
        </p>
        
        <div style={styles.heroBotoes}>
          <button style={styles.heroBotaoGrande} onClick={() => setTela("loginmedico")}>
            Acessar Painel do Médico
          </button>
          <button style={styles.heroBotaoGrandeSecundario} onClick={() => setTela("login")}>
            Acessar Área do Paciente
          </button>
        </div>
      </div>

      <div style={styles.divisor}></div>

      {/* VÍDEO */}
      <div style={styles.secaoVideo}>
        <div style={styles.secaoConteudo}>
          <div style={styles.secaoHeader}>
            <h2 style={styles.secaoTitulo}>Conheça a Tecnologia</h2>
            <div style={styles.linha}></div>
          </div>
          <p style={styles.secaoTexto}>Veja como funciona o nosso sensor óptico, que realiza a leitura não invasiva dos dados clínicos sem furar o dedo.</p>

          <div style={styles.videoWrapper}>
            <video ref={videoRef} src={videoTestes} poster={logoSipdus} style={styles.video} onClick={togglePlay} />
            <button style={styles.playButton} onClick={togglePlay}>
              {isPlaying ? "⏸" : "▶"}
            </button>
          </div>
        </div>
      </div>

      <div style={styles.divisor}></div>

      {/* SOBRE */}
      <div style={styles.secao} ref={sobreRef}>
        <div style={styles.secaoConteudo}>
          <div style={styles.secaoHeader}>
            <h2 style={styles.secaoTitulo}>Cuidado que acompanha você</h2>
            <div style={styles.linha}></div>
          </div>

          <p style={styles.secaoTexto}>
            Sabemos o quanto as medições diárias de glicemia podem ser incômodas. O Sipdus nasceu para mudar essa realidade, oferecendo uma alternativa portátil, não invasiva e indolor que traz mais conforto para o seu dia a dia.
          </p>

          <p style={styles.secaoTexto}>
            Unindo o sensor óptico <strong>MAX30102</strong> à técnica de fotopletismografia (PPG) e ao processamento do <strong>ESP32</strong>, captamos sinais fisiológicos com precisão. Tudo isso é analisado por algoritmos de inteligência artificial para estimar sua glicemia com segurança.
          </p>

          <p style={styles.secaoTexto}>
            E para que o seu médico esteja sempre ao seu lado, a plataforma web Sipdus integra os dados via Firebase. Assim, o profissional pode acompanhar seu histórico e evolução clínica de forma centralizada, facilitando a tomada de decisões e garantindo um cuidado mais próximo.
          </p>
        </div>
      </div>

      <div style={styles.divisor}></div>

      {/* OBJETIVO */}
      <div style={styles.secao}>
        <div style={styles.secaoConteudo}>
          <div style={styles.secaoHeader}>
            <h2 style={styles.secaoTitulo}>Nosso Propósito</h2>
            <div style={styles.linha}></div>
          </div>

          <p style={styles.secaoTexto}>
            Nosso objetivo é proporcionar mais qualidade de vida e autonomia para pessoas com diabetes. Através de uma solução acessível, unimos a tranquilidade de um aplicativo prático à segurança de um acompanhamento médico eficiente.
          </p>

          <p style={styles.secaoTexto}>
            <strong>O Sipdus não substitui os métodos tradicionais</strong>, mas sim complementa o seu tratamento. Queremos reduzir o desconforto das punções frequentes, incentivando um monitoramento mais leve e constante, sempre com o apoio do seu profissional de saúde.
          </p>
        </div>
      </div>

      <div style={styles.divisor}></div>

      {/* INTEGRANTES */}
      <div style={styles.secao} ref={integrantesRef}>
        <div style={styles.secaoConteudo}>
          <div style={styles.secaoHeader}>
            <h2 style={styles.secaoTitulo}>A Equipe por trás do Projeto</h2>
            <div style={styles.linha}></div>
          </div>

          <div style={styles.membroGrid}>
            <div style={styles.membroColuna}>
              {renderMembroCard({
                foto: fotoGiov,
                alt: "Giovana",
                nome: "Giovana Gomes",
                texto: "Desenvolvimento Web & Mobile. Responsável pela integração do banco de dados Firebase e interface de usuário no sistema.",
                cor: "#185FA5",
                instagram: "https://www.instagram.com/gih__gomees/",
              })}
              {renderMembroCard({
                foto: fotoJuliaBeck,
                alt: "Julia",
                nome: "Julia da Silva",
                texto: "Hardware & Eletrônica. Responsável pela montagem dos dispositivos físicos, sensores MAX30102 e integração do ESP32.",
                cor: "#185FA5",
                instagram: "https://www.instagram.com/jubeckxz_/",
              })}
            </div>

            <div style={styles.membroColunaDireita}>
              {renderMembroCard({
                foto: fotoJuliaLoca,
                alt: "Júlia",
                nome: "Júlia Locatelli",
                texto: "Software & Data Science. Responsável pelo modelo de Machine Learning e análise dos dados fisiológicos estimados.",
                cor: "#DC1429",
                instagram: "https://www.instagram.com/juuh_locatelli/",
              })}
            </div>
          </div>
        </div>
      </div>

      <div style={styles.divisor}></div>

      {/* FOOTER */}
      <div style={styles.footer}>
        <span style={styles.footerTxt}>projetosipdus@gmail.com</span>
        <span style={styles.footerTxt}>ETEC Bento Quirino • 2026</span>
        <span style={styles.footerTxt}>© SIPDUS - Projeto Integrador</span>
      </div>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: "#F8FAFC", 
    fontFamily: "'Inter', 'Hanken Grotesk', sans-serif",
    width: "100%",
    height: "100vh",
    overflowY: "auto",
    overflowX: "hidden",
  },
  containerContent: { minHeight: "100%" },
  
  header: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "16px 40px",
    backgroundColor: "#fff",
    borderBottom: "1px solid #E2E8F0",
    position: "sticky",
    top: 0,
    zIndex: 10,
    width: "100%",
    boxSizing: "border-box",
  },
  headerLogoWrap: { display: "flex", alignItems: "center", gap: 10 },
  headerInstaLink: { display: "flex", color: "#64748B", textDecoration: "none" },
  menuDireita: { display: "flex", alignItems: "center", gap: 20 },
  menuItemBotao: { background: "none", border: "none", cursor: "pointer", padding: 0 },
  menuItem: { color: "#334155", fontWeight: 600, fontSize: 14 },
  divisorVertical: { width: 1, height: 24, backgroundColor: "#E2E8F0", margin: "0 4px" },
  
  botaoHeaderSecundario: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#F0F9FF",
    padding: "10px 16px",
    borderRadius: 8,
    border: "1px solid #BAE6FD",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  botaoHeaderSecundarioTxt: { color: "#0369A1", fontWeight: 600, fontSize: 14 },
  
  botaoHeaderPrimario: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#24C1D8", // Azul claro da marca, mais acolhedor
    padding: "10px 16px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  botaoHeaderPrimarioTxt: { color: "#fff", fontWeight: 600, fontSize: 14 },

  hero: {
    position: "relative",
    backgroundColor: "#fff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "70px 20px",
    overflow: "hidden",
    width: "100%",
    boxSizing: "border-box",
    borderBottom: "1px solid #E2E8F0",
  },
  heroBlob1: {
    position: "absolute", width: 500, height: 500, borderRadius: "50%",
    filter: "blur(100px)", opacity: 0.1, background: "#24C1D8", top: -200, left: -150, zIndex: 0,
  },
  heroBlob2: {
    position: "absolute", width: 500, height: 500, borderRadius: "50%",
    filter: "blur(100px)", opacity: 0.1, background: "#DC1429", top: -150, right: -150, zIndex: 0,
  },
  heroLogo: { width: 200, height: 130, objectFit: "contain", position: "relative", zIndex: 1, marginBottom: 10 },
  seloHero: { backgroundColor: "#E6F7F9", color: "#1A9BB0", padding: "6px 16px", borderRadius: 20, fontSize: 13, fontWeight: 700, marginBottom: 16, zIndex: 1 },
  heroTitulo: { fontSize: 34, fontWeight: 800, color: "#0F172A", textAlign: "center", margin: "0 0 16px 0", zIndex: 1, maxWidth: 750, lineHeight: "1.2" },
  heroSubtitulo: { fontSize: 18, color: "#475569", textAlign: "center", maxWidth: 650, position: "relative", zIndex: 1, margin: "0 0 32px 0", lineHeight: "28px" },
  
  heroBotoes: { display: "flex", gap: 16, zIndex: 1, marginBottom: 24, flexWrap: "wrap", justifyContent: "center" },
  heroBotaoGrande: { backgroundColor: "#24C1D8", color: "#fff", fontSize: 16, fontWeight: 600, padding: "14px 28px", borderRadius: 8, border: "none", cursor: "pointer", boxShadow: "0px 4px 14px rgba(36, 193, 216, 0.2)" },
  heroBotaoGrandeSecundario: { backgroundColor: "#fff", color: "#185FA5", fontSize: 16, fontWeight: 600, padding: "14px 28px", borderRadius: 8, border: "1.5px solid #185FA5", cursor: "pointer" },

  secao: {
    position: "relative",
    overflow: "hidden",
    width: "100%",
    padding: "70px 24px",
    maxWidth: 1000,
    margin: "0 auto",
    boxSizing: "border-box",
  },
  secaoVideo: {
    position: "relative",
    overflow: "hidden",
    padding: "70px 24px",
    maxWidth: 1000,
    margin: "0 auto",
    width: "100%",
    boxSizing: "border-box",
  },
  secaoConteudo: { position: "relative", zIndex: 1 },
  secaoHeader: { width: "100%", alignSelf: "flex-start", marginBottom: 24 },
  secaoTitulo: { fontFamily: "'Inter', sans-serif", fontSize: 26, fontWeight: 700, color: "#0F172A", textAlign: "left", marginTop: 0, marginBottom: 12 },
  linha: { height: 4, backgroundColor: "#DC1429", width: 40, borderRadius: 2 },
  secaoTexto: { color: "#334155", lineHeight: "26px", fontSize: 16, marginBottom: 16, whiteSpace: "pre-line" },
  divisor: { height: 1, backgroundColor: "#E2E8F0", margin: "0 24px" },

  membroGrid: { display: "flex", flexDirection: "row", flexWrap: "wrap", gap: 60, justifyContent: "center", alignItems: "center" },
  membroColuna: { display: "flex", flexDirection: "column", gap: 40 },
  membroColunaDireita: { display: "flex", flexDirection: "column", justifyContent: "center" },
  membroCard: {
    display: "flex", flexDirection: "column", alignItems: "flex-start", width: 320, padding: 24,
    backgroundColor: "#fff", borderRadius: 16, boxShadow: "0px 4px 20px rgba(0,0,0,0.04)", border: "1px solid #E2E8F0", boxSizing: "border-box",
  },
  membroFotoWrap: { position: "relative", width: "100%", height: 200, marginBottom: 16 },
  membroFotoBloco: { position: "absolute", width: "90%", height: "90%", borderRadius: 16, top: 14, left: 14, opacity: 0.15 },
  membroFoto: { position: "relative", zIndex: 1, width: "100%", height: "100%", borderRadius: 16, backgroundColor: "#F8FAFC", objectFit: "cover", border: "2px solid #fff", boxShadow: "0px 4px 14px rgba(0,0,0,0.08)" },
  membroNomeLinha: { display: "flex", flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 12, flexWrap: "wrap" },
  membroNomePill: { display: "inline-block", fontSize: 13, fontWeight: 700, padding: "4px 12px", borderRadius: 20 },
  membroInstaLink: { display: "flex", alignItems: "center", textDecoration: "none" },
  membroTexto: { fontSize: 14, color: "#475569", lineHeight: "22px" },

  footer: { display: "flex", flexDirection: "column", alignItems: "center", padding: "40px 0", gap: 6, backgroundColor: "#fff", borderTop: "1px solid #E2E8F0" },
  footerTxt: { color: "#64748B", fontWeight: 500, fontSize: 13 },

  videoWrapper: {
    width: "100%", maxWidth: 640, height: 380, margin: "24px auto 0", borderRadius: 16,
    overflow: "hidden", backgroundColor: "#0F172A", position: "relative", boxShadow: "0px 8px 30px rgba(0,0,0,0.1)",
  },
  video: { position: "absolute", top: "50%", left: "50%", width: 380, height: 640, transform: "translate(-50%, -50%) rotate(90deg)", objectFit: "cover", backgroundColor: "#000", cursor: "pointer" },
  playButton: {
    position: "absolute", bottom: 16, left: "50%", transform: "translateX(-50%)", zIndex: 2,
    width: 48, height: 48, borderRadius: "50%", border: "none", backgroundColor: "rgba(15, 23, 42, 0.7)", color: "#fff", fontSize: 20, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
  },
};