import React, { useRef, useState } from "react";
import logoSipdus from "../assets/sipdus_logo.png";
import fotoGiov from "../assets/giov.jpg";
import fotoJuliaBeck from "../assets/juliabeck.jpg";
import fotoJuliaLoca from "../assets/julialoca.jpg";
import videoTestes from "../assets/testes_sipdus.mp4";

function IconInstagram({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="6"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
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
        <div
          style={{
            ...styles.membroFotoBloco,
            backgroundColor: membro.cor,
          }}
        />
        <img src={membro.foto} alt={membro.alt} style={styles.membroFoto} />
      </div>

      <div style={styles.membroNomeLinha}>
        <span
          style={{
            ...styles.membroNomePill,
            backgroundColor: `${membro.cor}20`,
            color: membro.cor,
          }}
        >
          {membro.nome}
        </span>

        <a
          href={membro.instagram}
          target="_blank"
          rel="noopener noreferrer"
          style={{ ...styles.membroInstaLink, color: membro.cor }}
        >
          <IconInstagram size={18} />
        </a>
      </div>

      <p style={styles.membroTexto}>{membro.texto}</p>
    </div>
  );

  return (
    <div
      style={{ ...styles.container, ...styles.containerContent }}
    >
      {/* HEADER */}
      <div style={styles.header}>
        <div style={styles.headerLogoWrap}>
          <a
            href="https://www.instagram.com/sipdus/"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.headerInstaLink}
          >
            <IconInstagram size={34} />
          </a>
        </div>

        <div style={styles.menuDireita}>
          <button style={styles.menuItemBotao} onClick={() => scrollPara(integrantesRef)}>
            <span style={styles.menuItem}>Integrantes</span>
          </button>
          <button style={styles.menuItemBotao} onClick={() => scrollPara(sobreRef)}>
            <span style={styles.menuItem}>Sobre</span>
          </button>
          <button style={styles.botaoHeaderSecundario} onClick={() => setTela("cadastromedico")}>
            <span style={styles.botaoHeaderSecundarioTxt}>Área do Profissional</span>
          </button>
          <button style={styles.botaoHeader} onClick={() => setTela("login")}>
            <span style={styles.botaoHeaderTxt}>Medições</span>
          </button>
        </div>
      </div>

      {/* HERO */}
      <div style={styles.hero}>
        <div style={styles.heroBlob1}></div>
        <div style={styles.heroBlob2}></div>
        <img src={logoSipdus} alt="Sipdus" style={styles.heroLogo} />
        <p style={styles.heroSubtitulo}>
          <strong>Monitoramento não invasivo para um acompanhamento mais confortável e sem dor!</strong>
        </p>
      </div>

      <div style={styles.divisor}></div>

      {/* VÍDEO */}
      <div style={styles.secaoVideo}>
        <div style={styles.secaoConteudo}>
          <div style={styles.secaoHeader}>
            <h2 style={styles.secaoTitulo}>Veja o protótipo em ação</h2>
            <div style={styles.linha}></div>
          </div>

          <div style={styles.videoWrapper}>
            <video
              ref={videoRef}
              src={videoTestes}
              poster={logoSipdus}
              style={styles.video}
              onClick={togglePlay}
            />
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
            <h2 style={styles.secaoTitulo}>Sobre o Projeto</h2>
            <div style={styles.linha}></div>
          </div>

          <p style={styles.secaoTexto}>
            O Sipdus é um projeto desenvolvido com o objetivo de explorar métodos alternativos para o monitoramento da glicemia em pessoas com diabetes. A proposta surgiu a partir da necessidade de buscar soluções que tornem o acompanhamento diário mais confortável, reduzindo o desconforto causado pelas medições tradicionais que exigem perfurações frequentes.

            Em fase experimental, o projeto apresenta uma alternativa tecnológica baseada em um dispositivo portátil, não invasivo e indolor, criado para auxiliar no controle da glicose de maneira mais simples e acessível. O Sipdus busca unir inovação e saúde, proporcionando uma experiência mais prática para o usuário e incentivando um acompanhamento mais frequente dos seus dados.
          </p>

          <p style={styles.secaoTexto}>
            O protótipo utiliza o sensor óptico MAX30102, originalmente desenvolvido para aplicações de oximetria e frequência cardíaca. Por meio da técnica de fotopletismografia (PPG), o sensor realiza a captura de sinais ópticos do corpo humano, permitindo a obtenção de informações fisiológicas utilizadas pelo sistema.

            Os dados coletados pelo dispositivo são processados pelo microcontrolador ESP32 e utilizados para a estimativa dos níveis de glicemia. A integração entre sensores, processamento de dados e algoritmos inteligentes permite o desenvolvimento de uma solução experimental voltada ao monitoramento mais confortável e eficiente.
          </p>

          <p style={styles.secaoTexto}>
            Além do dispositivo físico, o Sipdus conta com um aplicativo desenvolvido para complementar a experiência do usuário. A aplicação permite receber e organizar os dados coletados pelo protótipo, possibilitando o acompanhamento das medições, visualização do histórico e acesso às informações de saúde de forma simples e intuitiva.

            A comunicação entre hardware e software é realizada por meio da tecnologia Bluetooth Low Energy (BLE), permitindo a transmissão dos dados em tempo real. Dessa forma, o Sipdus apresenta uma solução integrada entre dispositivo e aplicativo, unindo mobilidade, tecnologia e praticidade para auxiliar no acompanhamento diário da glicemia.
          </p>
        </div>
      </div>

      <div style={styles.divisor}></div>

      {/* OBJETIVO */}
      <div style={styles.secao}>
        <div style={styles.secaoConteudo}>
          <div style={styles.secaoHeader}>
            <h2 style={styles.secaoTitulo}>Objetivo</h2>
            <div style={styles.linha}></div>
          </div>

          <p style={styles.secaoTexto}>
            O principal objetivo do Sipdus é desenvolver uma solução tecnológica capaz de auxiliar no monitoramento da glicemia de forma mais confortável, prática e acessível para pessoas com diabetes. O projeto busca integrar um dispositivo portátil e um aplicativo de acompanhamento, criando uma alternativa complementar aos métodos tradicionais de medição.

            A proposta é unir sensores, processamento de dados e uma aplicação mobile para facilitar o acompanhamento diário das informações de saúde. Dessa forma, o usuário pode acessar seus dados de maneira organizada, tornando o controle da glicemia mais simples e eficiente.
          </p>

          <p style={styles.secaoTexto}>
            <strong>O Sipdus não tem como objetivo substituir as tecnologias existentes</strong>, mas oferecer uma ferramenta complementar que auxilie no acompanhamento da glicemia e reduza a necessidade de punções frequentes.

            Por meio da integração entre hardware e software, o projeto busca aplicar a tecnologia não invasiva na área da saúde, proporcionando maior praticidade, autonomia e conforto aos usuários. Assim, o Sipdus contribui para um monitoramento mais acessível e uma melhor qualidade de vida para pessoas que convivem com a diabetes.
          </p>
        </div>
      </div>

      <div style={styles.divisor}></div>

      {/* INTEGRANTES */}
      <div style={styles.secao} ref={integrantesRef}>
        <div style={styles.secaoConteudo}>
          <div style={styles.secaoHeader}>
            <h2 style={styles.secaoTitulo}>Integrantes</h2>
            <div style={styles.linha}></div>
          </div>

          <div style={styles.membroGrid}>
            {/* Coluna esquerda: 2 cards empilhados */}
            <div style={styles.membroColuna}>
              {renderMembroCard({
                foto: fotoGiov,
                alt: "Giovana",
                nome: "Giovana Gomes de Souza",
                texto:
                  "Estudante do Técnico em Desenvolvimento de Sistemas na ETEC Bento Quirino, com interesse em tecnologia e desenvolvimento de soluções digitais. No projeto Sipdus, é responsável pelo desenvolvimento do aplicativo mobile, banco de dados e interface web, atuando na integração entre usuário e sistema.",
                cor: "#24C1D8",
                instagram: "https://www.instagram.com/gih__gomees/",
              })}
              {renderMembroCard({
                foto: fotoJuliaBeck,
                alt: "Julia",
                nome: "Julia da Silva Rodrigues Ferreira",
                texto:
                  "Estudante do Técnico em Desenvolvimento de Sistemas, com interesse na área de tecnologia e desenvolvimento de dispositivos hardware. No projeto Sipdus, é responsável pelo desenvolvimento dos dispositivos físicos, incluindo a parte de sensores e integração com o sistema.",
                cor: "#24C1D8",
                instagram: "https://www.instagram.com/jubeckxz_/",
              })}
            </div>

            {/* Coluna direita: 1 card centralizado entre os dois da esquerda */}
            <div style={styles.membroColunaDireita}>
              {renderMembroCard({
                foto: fotoJuliaLoca,
                alt: "Júlia",
                nome: "Júlia Vieira Locatelli de Sousa",
                texto:
                  "Estudante do Técnico em Desenvolvimento de Sistemas, com participação em olimpíadas científicas e hackathons. No projeto Sipdus, atua no desenvolvimento do modelo de Machine Learning, responsável pelo processamento, análise e organização dos dados utilizados pelo sistema para auxiliar na estimativa dos resultados.",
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
        <span style={styles.footerTxt}>@sipdus</span>
        <span style={styles.footerTxt}>projetosipdus@gmail.com</span>
        <span style={styles.footerTxt}>2026 • SIPDUS</span>
      </div>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: "#fff",
    fontFamily: "'Hanken Grotesk', sans-serif",
    width: "100%",
    height: "100vh",
    overflowY: "auto",
    overflowX: "hidden",
  },

  containerContent: {
    minHeight: "100%",
  },

  header: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "16px 40px",
    backgroundColor: "#fff",
    borderBottom: "1px solid #eee",
    position: "sticky",
    top: 0,
    zIndex: 10,
    width: "100%",
    boxSizing: "border-box",
  },

  headerLogo: {
    height: 40,
    objectFit: "contain",
  },

  headerLogoWrap: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  headerInstaLink: {
    display: "flex",
    alignItems: "center",
    color: "#DC1429",
    textDecoration: "none",
  },

  menuDireita: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 24,
  },

  menuItemBotao: {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: 0,
  },

  menuItem: {
    color: "#111",
    fontWeight: 700,
    fontSize: 14,
  },

  botaoHeader: {
    backgroundColor: "#DC1429",
    padding: "9px 16px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
  },

  botaoHeaderTxt: {
    color: "#fff",
    fontWeight: 800,
    fontSize: 14,
  },

  botaoHeaderSecundario: {
    backgroundColor: "transparent",
    padding: "8px 16px",
    borderRadius: 8,
    border: "1.5px solid #24C1D8",
    cursor: "pointer",
  },

  botaoHeaderSecundarioTxt: {
    color: "#24C1D8",
    fontWeight: 800,
    fontSize: 14,
  },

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
  },

  heroBlob1: {
    position: "absolute",
    width: 420,
    height: 420,
    borderRadius: "50%",
    filter: "blur(90px)",
    opacity: 0.15,
    background: "#24C1D8",
    top: -150,
    left: -150,
    zIndex: 0,
  },

  heroBlob2: {
    position: "absolute",
    width: 420,
    height: 420,
    borderRadius: "50%",
    filter: "blur(90px)",
    opacity: 0.15,
    background: "#DC1429",
    top: -100,
    right: -150,
    zIndex: 0,
  },

  heroLogo: {
    width: 280,
    height: 200,
    objectFit: "contain",
    position: "relative",
    zIndex: 1,
  },

  heroSubtitulo: {
    marginTop: 12,
    fontSize: 16,
    color: "#111",
    textAlign: "center",
    maxWidth: 500,
    position: "relative",
    zIndex: 1,
  },

  secao: {
    position: "relative",
    overflow: "hidden",
    width: "100%",
    padding: "100px 24px",
    maxWidth: 1000,
    margin: "0 auto",
    boxSizing: "border-box",
  },

  secaoVideo: {
    position: "relative",
    overflow: "hidden",
    padding: "100px 24px",
    maxWidth: 1000,
    margin: "0 auto",
    width: "100%",
    boxSizing: "border-box",
  },

  secaoConteudo: {
    position: "relative",
    zIndex: 1,
  },

  secaoHeader: {
    width: "100%",
    alignSelf: "flex-start",
    marginBottom: 18,
  },

  secaoTitulo: {
    fontFamily: "'Hanken Grotesk', sans-serif",
    fontSize: 26,
    fontWeight: 900,
    color: "#111",
    textAlign: "left",
    marginTop: 0,
    marginBottom: 10,
  },

  linha: {
    height: 3,
    backgroundColor: "#DC1429",
    width: 50,
    borderRadius: 2,
  },

  secaoTexto: {
    color: "#111",
    lineHeight: "24px",
    fontSize: 15,
    marginBottom: 14,
    whiteSpace: "pre-line",
  },

  divisor: {
    height: 1,
    backgroundColor: "#eee",
    margin: "0 24px",
  },

  membroGrid: {
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 100,
    justifyContent: "center",
    alignItems: "center",
  },

  membroColuna: {
    display: "flex",
    flexDirection: "column",
    gap: 80,
  },

  membroColunaDireita: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },

  membroCard: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    width: 320,
    padding: 26,
    backgroundColor: "#fff",
    borderRadius: 20,
    boxShadow: "0px 4px 20px rgba(0,0,0,0.08)",
    border: "1px solid #f0f0f0",
    boxSizing: "border-box",
    transition: "margin-top 0.3s ease",
  },

  membroFotoWrap: {
    position: "relative",
    width: "100%",
    height: 220,
    marginBottom: 18,
  },

  membroFotoBloco: {
    position: "absolute",
    width: "90%",
    height: "90%",
    borderRadius: 18,
    top: 14,
    left: 14,
    opacity: 0.25,
  },

  membroFoto: {
    position: "relative",
    zIndex: 1,
    width: "100%",
    height: "100%",
    borderRadius: 18,
    backgroundColor: "#f0f0f0",
    objectFit: "cover",
    border: "3px solid #fff",
    boxShadow: "0px 4px 14px rgba(0,0,0,0.10)",
  },

  membroNomeLinha: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
    flexWrap: "wrap",
  },

  membroNomePill: {
    display: "inline-block",
    fontSize: 12,
    fontWeight: 800,
    padding: "5px 12px",
    borderRadius: 20,
  },

  membroInstaLink: {
    display: "flex",
    alignItems: "center",
    textDecoration: "none",
  },

  membroTexto: {
    fontSize: 13,
    color: "#111",
    lineHeight: "21px",
  },

  footer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "32px 0",
    gap: 4,
  },

  footerTxt: {
    color: "#111",
    fontWeight: 700,
    fontSize: 13,
  },

  videoWrapper: {
    width: "100%",
    maxWidth: 640,
    height: 380,
    margin: "20px auto 0",
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: "#000",
    position: "relative",
    boxShadow: "0px 8px 30px rgba(0,0,0,0.15)",
  },

  video: {
    position: "absolute",
    top: "50%",
    left: "50%",
    width: 380,
    height: 640,
    transform: "translate(-50%, -50%) rotate(90deg)",
    objectFit: "cover",
    backgroundColor: "#000",
    cursor: "pointer",
  },

  playButton: {
    position: "absolute",
    bottom: 16,
    left: "50%",
    transform: "translateX(-50%)",
    zIndex: 2,
    width: 48,
    height: 48,
    borderRadius: "50%",
    border: "none",
    backgroundColor: "rgba(0,0,0,0.6)",
    color: "#fff",
    fontSize: 20,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
};