import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";

export default function TelaEsqueceuSenha({ setTela }) {
  const [enviado, setEnviado] = useState(false);

  const handleEnviar = () => {
    setEnviado(true);
    setTimeout(() => {
      setEnviado(false);
      setTela("login");
    }, 3000);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>

        <Image
          source={require("../assets/sipdus_logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        {enviado && (
          <View style={styles.notificacao}>
            <Text style={styles.notificacaoTexto}>
              ✓ Link de redefinição enviado! Verifique seu e-mail.
            </Text>
          </View>
        )}

        <View style={styles.header}>
          <TouchableOpacity onPress={() => setTela("login")}>
            <Text style={styles.voltar}>←</Text>
          </TouchableOpacity>
          <Text style={styles.titulo}>Recuperar senha</Text>
        </View>

        <Text style={styles.descricao}>
          Informe o e-mail cadastrado e enviaremos um link para você redefinir sua senha.
        </Text>

        <Text style={styles.label}>Email</Text>

        <TextInput
          placeholder="@gmail.com"
          placeholderTextColor="#9A8B80"
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.input}
        />

        <TouchableOpacity style={styles.botao} onPress={handleEnviar}>
          <Text style={styles.textoBotao}>Enviar link</Text>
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

  notificacao: {
    backgroundColor: "#e6f4ea",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#34a853",
  },

  notificacaoTexto: {
    color: "#1e7e34",
    fontSize: 13,
    fontWeight: "bold",
    textAlign: "center",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },

  voltar: {
    fontSize: 20,
    color: "#DC1429",
  },

  titulo: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#4A3428",
  },

  descricao: {
    fontSize: 13,
    color: "#9A8B80",
    lineHeight: 20,
    marginBottom: 24,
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
    marginBottom: 28,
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
  }
});