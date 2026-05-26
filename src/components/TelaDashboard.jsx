import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

export default function TelaDashboard({ setTela }) {
  const metricas = [
    {
      titulo: "Saturação de oxigênio",
      sigla: "SpO²",
      valor: 98,
      unidade: "%",
      referencia: "95 – 100%",
      status: "Normal",
      statusOk: true,
      cor: "#185FA5",
      fundo: "#e6f1fb",
      extras: [
        { label: "Mínima", valor: "94%" },
        { label: "Máxima", valor: "99%" },
      ],
    },
    {
      titulo: "Frequência cardíaca",
      sigla: "BPM",
      valor: 87,
      unidade: " bpm",
      referencia: "60 – 100 bpm",
      status: "Normal",
      statusOk: true,
      cor: "#DC1429",
      fundo: "#fcebeb",
      extras: [
        { label: "Mínima", valor: "62 bpm" },
        { label: "Máxima", valor: "104 bpm" },
      ],
    },
    {
      titulo: "Glicemia",
      sigla: "mg/dL",
      valor: 142,
      unidade: " mg/dL",
      referencia: "70 – 130 mg/dL",
      status: "Atenção",
      statusOk: false,
      cor: "#854F0B",
      fundo: "#faeeda",
      extras: [
        { label: "Jejum", valor: "98 mg/dL" },
        { label: "Pós-prandial", valor: "142 mg/dL" },
      ],
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <View>
          <Text style={styles.topNome}>Olá, João</Text>
          <Text style={styles.topSub}>Monitoramento em tempo real</Text>
        </View>
        <TouchableOpacity style={styles.avatarBtn}>
          <Text style={styles.avatarTexto}>JO</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {metricas.map((m, i) => (
          <View key={i} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={[styles.iconBox, { backgroundColor: m.fundo }]}>
                <Text style={{ fontSize: 18, color: m.cor }}>
                  {m.sigla === "SpO²" ? "💨" : m.sigla === "BPM" ? "♥" : "💧"}
                </Text>
              </View>
              <View>
                <Text style={styles.cardTitulo}>{m.titulo}</Text>
                <Text style={styles.cardSigla}>{m.sigla}</Text>
              </View>
            </View>

            <View style={styles.cardRow}>
              <View>
                <Text style={[styles.cardValor, { color: m.cor }]}>
                  {m.valor}
                  <Text style={styles.cardUnidade}>{m.unidade}</Text>
                </Text>
                <View
                  style={[
                    styles.badge,
                    m.statusOk ? styles.badgeOk : styles.badgeAlert,
                  ]}
                >
                  <Text
                    style={[
                      styles.badgeTexto,
                      { color: m.statusOk ? "#1e7e34" : "#e65100" },
                    ]}
                  >
                    {m.status}
                  </Text>
                </View>
              </View>
              <View style={{ alignItems: "flex-end" }}>
                <Text style={styles.refLabel}>Referência</Text>
                <Text style={styles.refValor}>{m.referencia}</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.miniGrid}>
              {m.extras.map((e, j) => (
                <View key={j} style={styles.miniCard}>
                  <Text style={styles.miniLabel}>{e.label}</Text>
                  <Text style={[styles.miniValor, { color: m.cor }]}>
                    {e.valor}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        ))}

        <Text style={styles.ultimaAtt}>
          Última atualização: hoje às 14:32
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#24C1D8",
    padding: 16,
    paddingTop: 48,
  },

  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  topNome: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },

  topSub: {
    fontSize: 12,
    color: "#e0f7fa",
  },

  avatarBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },

  avatarTexto: {
    color: "#24C1D8",
    fontWeight: "bold",
    fontSize: 14,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#24C1D8",
    padding: 16,
    marginBottom: 14,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
  },

  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  cardTitulo: {
    fontSize: 13,
    color: "#6B5245",
    fontWeight: "500",
  },

  cardSigla: {
    fontSize: 11,
    color: "#9A8B80",
  },

  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },

  cardValor: {
    fontSize: 36,
    fontWeight: "bold",
    lineHeight: 40,
  },

  cardUnidade: {
    fontSize: 14,
    fontWeight: "400",
    color: "#9A8B80",
  },

  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
    marginTop: 6,
  },

  badgeOk: {
    backgroundColor: "#e6f4ea",
  },

  badgeAlert: {
    backgroundColor: "#fff3e0",
  },

  badgeTexto: {
    fontSize: 11,
    fontWeight: "bold",
  },

  refLabel: {
    fontSize: 11,
    color: "#9A8B80",
    marginBottom: 2,
  },

  refValor: {
    fontSize: 12,
    color: "#6B5245",
  },

  divider: {
    height: 0.5,
    backgroundColor: "#F0EEEE",
    marginVertical: 10,
  },

  miniGrid: {
    flexDirection: "row",
    gap: 10,
  },

  miniCard: {
    flex: 1,
    backgroundColor: "#F0EEEE",
    borderRadius: 8,
    padding: 10,
  },

  miniLabel: {
    fontSize: 11,
    color: "#9A8B80",
    marginBottom: 2,
  },

  miniValor: {
    fontSize: 16,
    fontWeight: "bold",
  },

  ultimaAtt: {
    textAlign: "center",
    color: "#e0f7fa",
    fontSize: 11,
    marginBottom: 24,
    marginTop: 4,
  },
});