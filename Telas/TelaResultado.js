import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function TelaResultado({ route, navigation }) {
  const { acertos } = route.params;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Fim de Jogo!</Text>
      <Text style={styles.text}>Você acertou {acertos} Pokémon(s)!</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Jogo")}
      >
        <Text style={styles.buttonText}>Tentar Novamente</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#E63946", // vermelho Pokémon
    marginBottom: 15,
  },
  text: {
    fontSize: 20,
    color: "#333",
    marginBottom: 40,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#457B9D",
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 12,
    elevation: 3, // sombra no Android
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
