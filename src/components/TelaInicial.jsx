import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
} from "react-native";

export default function Home({ setTela }) {
  const [expandido, setExpandido] = useState(null);

  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.menuDireita}>
          <TouchableOpacity>
            <Text style={styles.menuItem}>Integrantes</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.menuItem}>Sobre</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.botaoHeader}
            onPress={() => setTela("login")}
          >
            <Text style={styles.botaoHeaderTxt}>Medições</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* HERO */}
      <View style={styles.hero}>
        <Image
          source={require("../assets/sipdus_logo.png")}
          style={styles.heroLogo}
          resizeMode="contain"
        />
      </View>

      {/* SOBRE */}
      <View style={styles.secao}>
        <View style={styles.secaoHeader}>
          <Text style={styles.secaoTitulo}>Sobre o Projeto</Text>
          <View style={styles.linha} />
        </View>
        <Text style={styles.secaoTexto}>
          O Sipdus é um estudo sobre métodos alternativos e de complemento para a medição da glicemia em pessoas diagnosticadas com diabetes. Este trabalho descreve, em fase experimental, o desenvolvimento de um dispositivo portátil, não invasivo e indolor, destinado ao controle diário da glicemia, reduzindo as perfurações constantes.
        </Text>
        <Text style={styles.secaoTexto}>
          O protótipo é equipado com sensor óptico MAX30102, originalmente projetado para medir oximetria e frequência cardíaca, e utiliza técnicas de fotopletismografia (PPG) para detectar variações no volume sanguíneo por meio da emissão e recepção de luz. A eficiência do sensor será realizada por meio de Machine Learning, correlacionando sinais PPG com níveis glicêmicos.
        </Text>
        <Text style={styles.secaoTexto}>
          Observa-se ainda a carência de aplicativos eficazes que auxiliem no acompanhamento das medições diárias de glicose. Em grande parte dos casos, o paciente depende exclusivamente da própria memória para registrar os valores, o que pode comprometer o controle adequado da doença. Essa limitação reforça a necessidade de soluções integradas que unam hardware e software em um mesmo ecossistema.
        </Text>
      </View>

      <View style={styles.divisor} />

      {/* OBJETIVO */}
      <View style={styles.secao}>
        <View style={styles.secaoHeader}>
          <Text style={styles.secaoTitulo}>Objetivo</Text>
          <View style={styles.linha} />
        </View>
        <Text style={styles.secaoTexto}>
          O Projeto Sipdus propõe o desenvolvimento de um dispositivo indolor, portátil e de baixo custo para o monitoramento contínuo da glicemia em tempo real, com ênfase em acessibilidade, confiabilidade e usabilidade. O sistema também considera sintomas associados a variações glicêmicas, como cefaléia, visão turva e fadiga em quadros de hiperglicemia, além de tremores, sudorese e fraqueza em episódios de hipoglicemia.
        </Text>
        <Text style={styles.secaoTexto}>
          O objetivo não é substituir as tecnologias existentes, mas oferecer uma ferramenta complementar, capaz de ampliar o acesso ao monitoramento glicêmico, reduzir a necessidade de punções frequentes e fortalecer uma abordagem mais humanizada, inclusiva e sustentável no cuidado com a diabetes.
        </Text>
      </View>

      <View style={styles.divisor} />

      {/* TECNOLOGIAS */}
      <View style={styles.secao}>
        <View style={styles.secaoHeader}>
          <Text style={styles.secaoTitulo}>Tecnologias</Text>
          <View style={styles.linha} />
        </View>
        <Text style={styles.secaoTexto}>
          O protótipo utiliza um sensor óptico MAX30102, adaptado e calibrado com algoritmos de aprendizado de máquina (árvores de decisão), permitindo a estimativa dos níveis glicêmicos. O processamento é realizado por uma placa ESP32 com display touchscreen, ideal para IoT. A conexão com o aplicativo ocorre via Bluetooth, possibilitando monitoramento em tempo real.
        </Text>

        <Text style={styles.subTitulo}>Materiais principais:</Text>

        {[
          { nome: "Sensor óptico MAX30102", desc: "Componente central do Sipdus, responsável por captar sinais PPG e estimar os níveis de glicose no sangue." },
          { nome: "Placa ESP32 com display touchscreen", desc: "Unidade central do sistema, responsável pela aquisição de dados, processamento local e exibição dos resultados." },
          { nome: "Bateria Li-Po 3.7V 1000mAh", desc: "Fonte de alimentação recarregável, garantindo portabilidade e autonomia." },
          { nome: "Jumpers e conectores (Dupont)", desc: "Para conexão segura entre sensor e placa." },
          { nome: "Estrutura impressa em 3D (PLA)", desc: "Case protetivo projetado para acomodar todos os componentes, garantindo ergonomia e durabilidade." },
        ].map((item, i) => (
          <View key={i} style={styles.techItem}>
            <View style={styles.techBullet} />
            <View style={{ flex: 1 }}>
              <Text style={styles.techNome}>{item.nome}</Text>
              <Text style={styles.techDesc}>{item.desc}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.divisor} />

      {/* INTEGRANTES */}
      <View style={styles.secao}>
        <View style={styles.secaoHeader}>
          <Text style={styles.secaoTitulo}>Integrantes</Text>
          <View style={styles.linha} />
        </View>

        {[
          {
            nome: "Giovana Gomes de Souza",
            foto: require("../assets/giov.jpg"),
            resumo: "Nasceu em Campinas em 27 de maio de 2009. Estuda na ETEC Bento Quirino no Técnico em Desenvolvimento de Sistemas.",
            completo: "Sempre demonstrou grande interesse pela área de tecnologia, com planos de ingressar no curso de Cibersegurança. Tem afinidade com design e participou de olimpíadas como OBMEP, OBS e Canguru de Matemática.",
          },
          {
            nome: "Julia da Silva Rodrigues Ferreira",
            foto: require("../assets/juliabeck.jpg"),
            resumo: "Nascida em Campinas em 11 de março de 2009. Cursa Técnico em Desenvolvimento de Sistemas na ETEC Bento Quirino.",
            completo: "Tem grande interesse por engenharia de software e eletrônica. Seu objetivo é cursar Engenharia de Software na FATEC. Participou da OBMEP e Canguru de Matemática.",
          },
          {
            nome: "Júlia Vieira Locatelli de Sousa",
            foto: require("../assets/julialoca.jpg"),
            resumo: "Nasceu em 18 de setembro de 2008. Cursa Técnico em Desenvolvimento de Sistemas na ETEC Bento Quirino.",
            completo: "Tem como meta ingressar em ADS na FATEC. Participou da Canguru de Matemática, OBMEP, OBS, OBAFOG, Hackathon de Robocode e Hackteen da Venturus.",
          },
        ].map((integrante, i) => {
          const fotoEsquerda = i % 2 === 0;
          return (
            <View key={i} style={[styles.membroCard, i < 2 && styles.membroDivisor]}>

              {fotoEsquerda && (
                <Image
                  source={integrante.foto}
                  style={styles.membroFoto}
                  resizeMode="cover"
                />
              )}

              <View style={styles.membroTextoWrap}>
                <Text style={styles.membroNome}>{integrante.nome}</Text>
                <Text style={styles.membroTexto}>{integrante.resumo}</Text>
                {expandido === i && (
                  <Text style={styles.membroTexto}>{integrante.completo}</Text>
                )}
                <TouchableOpacity onPress={() => setExpandido(expandido === i ? null : i)}>
                  <Text style={styles.verMais}>
                    {expandido === i ? "Ver menos ▲" : "Ver mais ▼"}
                  </Text>
                </TouchableOpacity>
              </View>

              {!fotoEsquerda && (
                <Image
                  source={integrante.foto}
                  style={styles.membroFoto}
                  resizeMode="cover"
                />
              )}

            </View>
          );
        })}
      </View>

      {/* FOOTER */}
      <View style={styles.divisor} />
      <View style={styles.footer}>
        <Text style={styles.footerTxt}>@sipdus</Text>
        <Text style={styles.footerTxt}>contato@sipdus.com</Text>
        <Text style={styles.footerTxt}>2026 • SIPDUS</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  // HEADER
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 12,
    paddingBottom: 10,
    paddingHorizontal: 20,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  headerLogo: {
    width: 140,
    height: 50,
  },
  menuDireita: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 14,
  },
  menuItem: {
    color: "#111",
    fontWeight: "700",
    fontSize: 13,
  },
  botaoHeader: {
    backgroundColor: "#DC1429",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  botaoHeaderTxt: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 13,
  },

  // HERO
  hero: {
    backgroundColor: "#fff",
    alignItems: "center",
    paddingVertical: 32,
  },
  heroLogo: {
    width: 220,
    height: 160,
  },

  // SEÇÕES
  secao: {
    paddingHorizontal: 24,
    paddingVertical: 28,
    backgroundColor: "#fff",
  },
  secaoHeader: {
    marginBottom: 18,
  },
  secaoTitulo: {
    fontSize: 26,
    fontWeight: "900",
    color: "#111",
    marginBottom: 8,
  },
  linha: {
    height: 3,
    backgroundColor: "#DC1429",
    width: 50,
    borderRadius: 2,
  },
  secaoTexto: {
    color: "#444",
    lineHeight: 24,
    fontSize: 14,
    marginBottom: 12,
  },
  divisor: {
    height: 1,
    backgroundColor: "#eee",
    marginHorizontal: 24,
  },

  // TECNOLOGIAS
  subTitulo: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111",
    marginTop: 8,
    marginBottom: 12,
  },
  techItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    marginBottom: 14,
  },
  techBullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#DC1429",
    marginTop: 6,
    flexShrink: 0,
  },
  techNome: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111",
    marginBottom: 2,
  },
  techDesc: {
    fontSize: 13,
    color: "#444",
    lineHeight: 20,
  },

  // INTEGRANTES
  membroCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    paddingVertical: 20,
  },
  membroDivisor: {
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  membroFoto: {
    width: 100,
    height: 100,
    borderRadius: 16,
    backgroundColor: "#f0f0f0",
    flexShrink: 0,
  },
  membroTextoWrap: {
    flex: 1,
  },
  membroNome: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111",
    marginBottom: 6,
  },
  membroTexto: {
    fontSize: 13,
    color: "#444",
    lineHeight: 20,
    marginBottom: 6,
  },
  verMais: {
    fontSize: 12,
    color: "#DC1429",
    fontWeight: "700",
  },

  // FOOTER
  footer: {
    alignItems: "center",
    paddingVertical: 28,
  },
  footerTxt: {
    color: "#9aaab5",
    fontWeight: "700",
    fontSize: 13,
    marginBottom: 4,
  },
});