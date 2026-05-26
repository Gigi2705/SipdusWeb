import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";

export default function TelaLogin({ setTela }) {

  return (
    <View style={styles.container}>
      <View style={styles.card}>

        <Image
          source={require("../assets/sipdus_logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <View style={styles.tabs}>
          <TouchableOpacity style={styles.tabAtiva}>
            <Text style={styles.textoTabAtiva}>
              Entrar
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.tab}
            onPress={() => setTela("criar")}
            >
          <Text style={styles.textoTab}>
             Criar conta
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>Email</Text>

        <TextInput
          placeholder="@gmail.com"
          placeholderTextColor="#9A8B80"
          style={styles.input}
        />

        <Text style={styles.label}>Senha</Text>

        <TextInput
          placeholder="••••••••"
          placeholderTextColor="#9A8B80"
          secureTextEntry
          style={styles.input}
        />

        <TouchableOpacity style={styles.botao} onPress={() => setTela("dashboard")}>
          <Text style={styles.textoBotao}>
            Entrar
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setTela("esqueceu")}>
          <Text style={styles.esqueceu}>Esqueceu sua senha?</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#24C1D8",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    width: 350,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 28,
    borderWidth: 1,
    borderColor: "#24C1D8",
  },

  logo: {
    width: 200,
    height: 140,
    alignSelf: "center",
    marginBottom: 18,
  },

  tabs: {
    flexDirection: "row",
    backgroundColor: "#F0EEEE",
    borderRadius: 8,
    marginBottom: 28,
    overflow: "hidden",
  },

  tabAtiva: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingVertical: 8,
    alignItems: "center",
  },

  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: "center",
  },

  textoTabAtiva: {
    fontWeight: "bold",
    color: "#4A3428",
    fontSize: 13,
  },

  textoTab: {
    color: "#4A3428",
    fontSize: 13,
  },

  label: {
    fontSize: 15,
    color: "#6B5245",
    marginBottom: 8,
  },

  input: {
    backgroundColor: "#F0EEEE",
    borderRadius: 8,
    paddingHorizontal: 14,
    height: 40,
    marginBottom: 18,
    color: "#4A3428",
  },

  botao: {
    backgroundColor: "#DC1429",
    height: 50,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },

  textoBotao: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },

  esqueceu: {
    textAlign: "center",
    marginTop: 18,
    color: "#DC1429",
    fontWeight: "bold",
    fontSize: 13,
  },
});