import React, { useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
} from "react-native";

export default function Home({ setTela }) {
  const scrollRef = useRef(null);
  const sobreY = useRef(0);
  const integrantesY = useRef(0);

  return (
    <ScrollView ref={scrollRef} style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.menuDireita}>
          <TouchableOpacity onPress={() => scrollRef.current.scrollTo({ y: integrantesY.current, animated: true })}>
            <Text style={styles.menuItem}>Integrantes</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => scrollRef.current.scrollTo({ y: sobreY.current, animated: true })}>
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

      <View style={styles.divisor} />

      {/* SOBRE */}
      <View
        style={styles.secao}
        onLayout={(e) => sobreY.current = e.nativeEvent.layout.y}
      >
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
          { nome: "Estrutura impressa em 3D (PLA)", desc: "Case projetado para acomodar todos os componentes, garantindo ergonomia e durabilidade." },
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
      <View
        style={styles.secao}
        onLayout={(e) => integrantesY.current = e.nativeEvent.layout.y}
      >
        <View style={styles.secaoHeader}>
          <Text style={styles.secaoTitulo}>Integrantes</Text>
          <View style={styles.linha} />
        </View>

        {/* Giovana — foto esquerda */}
        <View style={[styles.membroCard, styles.membroDivisor]}>
          <Image
            source={require("../assets/giov.jpg")}
            style={styles.membroFoto}
            resizeMode="cover"
          />
          <View style={styles.membroTextoWrap}>
            <Text style={styles.membroNome}>Giovana Gomes de Souza</Text>
            <Text style={styles.membroTexto}>
              Nasceu em Campinas em 27 de maio de 2009. Estuda na ETEC Bento Quirino no Técnico em Desenvolvimento de Sistemas. Tem planos de ingressar em Cibersegurança e participou de olimpíadas como OBMEP, OBS e Canguru de Matemática.
            </Text>
          </View>
        </View>

        {/* Julia Beck — foto direita */}
        <View style={[styles.membroCard, styles.membroDivisor]}>
          <View style={styles.membroTextoWrap}>
            <Text style={styles.membroNome}>Julia da Silva Rodrigues Ferreira</Text>
            <Text style={styles.membroTexto}>
              Nascida em Campinas em 11 de março de 2009. Cursa Técnico em Desenvolvimento de Sistemas na ETEC Bento Quirino. Tem interesse por engenharia de software e eletrônica, e quer cursar Engenharia de Software na FATEC.
            </Text>
          </View>
          <Image
            source={require("../assets/juliabeck.jpg")}
            style={styles.membroFoto}
            resizeMode="cover"
          />
        </View>

        {/* Julia Loca — foto esquerda */}
        <View style={styles.membroCard}>
          <Image
            source={require("../assets/julialoca.jpg")}
            style={styles.membroFoto}
            resizeMode="cover"
          />
          <View style={styles.membroTextoWrap}>
            <Text style={styles.membroNome}>Júlia Vieira Locatelli de Sousa</Text>
            <Text style={styles.membroTexto}>
              Nasceu em 18 de setembro de 2008. Cursa Técnico em Desenvolvimento de Sistemas na ETEC Bento Quirino. Tem como meta ingressar em ADS na FATEC. Participou da OBMEP, OBS, OBAFOG, Hackathon de Robocode e Hackteen da Venturus.
            </Text>
          </View>
        </View>

      </View>

      <View style={styles.divisor} />

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerTxt}>@sipdus</Text>
        <Text style={styles.footerTxt}>projetosipdus@gmail.com</Text>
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
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 48,
    paddingBottom: 14,
    paddingHorizontal: 24,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  menuDireita: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 20,
  },
  menuItem: {
    color: "#111",
    fontWeight: "700",
    fontSize: 14,
  },
  botaoHeader: {
    backgroundColor: "#DC1429",
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 8,
  },
  botaoHeaderTxt: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 14,
  },
  hero: {
    backgroundColor: "#fff",
    alignItems: "center",
    paddingVertical: 40,
  },
  heroLogo: {
    width: 280,
    height: 200,
  },
  secao: {
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  secaoHeader: {
    marginBottom: 20,
  },
  secaoTitulo: {
    fontSize: 28,
    fontWeight: "900",
    color: "#111",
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
    lineHeight: 26,
    fontSize: 15,
    marginBottom: 14,
  },
  divisor: {
    height: 1,
    backgroundColor: "#eee",
    marginHorizontal: 24,
  },
  subTitulo: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111",
    marginTop: 8,
    marginBottom: 14,
  },
  techItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 16,
  },
  techBullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#DC1429",
    marginTop: 7,
    flexShrink: 0,
  },
  techNome: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111",
    marginBottom: 3,
  },
  techDesc: {
    fontSize: 13,
    color: "#111",
    lineHeight: 21,
  },
  membroCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
    paddingVertical: 24,
  },
  membroDivisor: {
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  membroFoto: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#f0f0f0",
    flexShrink: 0,
  },
  membroTextoWrap: {
    flex: 1,
  },
  membroNome: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111",
    marginBottom: 6,
  },
  membroTexto: {
    fontSize: 13,
    color: "#111",
    lineHeight: 21,
  },
  footer: {
    alignItems: "center",
    paddingVertical: 32,
    gap: 4,
  },
  footerTxt: {
    color: "#111",
    fontWeight: "700",
    fontSize: 13,
  },
});