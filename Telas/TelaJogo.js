import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity } from "react-native";
import { useState } from "react";

const pokemons = [
  { nome: "charmander", imagem: require("../assets/Charmander.png") },
  { nome: "bulbasaur", imagem: require("../assets/Bulbasaur.png") },
  { nome: "squirtle", imagem: require("../assets/Squirtle.png") },
  { nome: "pikachu", imagem: require("../assets/Pikachu.png") },
];
export default function TelaJogo({ navigation }) {
  const [pokemonAtual, setPokemonAtual] = useState(
    pokemons[Math.floor(Math.random() * pokemons.length)]
  );
  const [resposta, setResposta] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [tentativas, setTentativas] = useState(0);
  const [acertos, setAcertos] = useState(0);
  const verificarResposta = () => {
    if (resposta.trim().toLowerCase() === pokemonAtual.nome) {
      setMensagem(`✅ Acertou! É o ${pokemonAtual.nome}!`);
      setAcertos(acertos + 1);
    } else {
      setMensagem("❌ Errou! Tente novamente!");
    }
    setTentativas(tentativas + 1);
    if (tentativas + 1 >= 10) {
      navigation.navigate("Resultado", { acertos: resposta.trim().toLowerCase() === pokemonAtual.nome ? acertos + 1 : acertos });
    }
  };
  const proximoPokemon = () => {
    const novo = pokemons[Math.floor(Math.random() * pokemons.length)];
    setPokemonAtual(novo);
    setResposta("");
    setMensagem("");
  };
  return (
    <View style={styles.container}>
      <Image source={pokemonAtual.imagem} style={styles.image} />
      <Text style={styles.title}>Quem é esse Pokémon?</Text>
      <Text style={styles.subTitle}>Tentativa {tentativas}/10</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o nome aqui..."
        placeholderTextColor="#aaa"
        value={resposta}
        onChangeText={setResposta}
      />
      <TouchableOpacity style={styles.button} onPress={verificarResposta}>
        <Text style={styles.buttonText}>Verificar</Text>
      </TouchableOpacity>
      {mensagem !== "" && <Text style={styles.feedback}>{mensagem}</Text>}
      {mensagem !== "" && tentativas < 10 && (
        <TouchableOpacity style={[styles.button, styles.nextButton]} onPress={proximoPokemon}>
          <Text style={styles.buttonText}>Próximo Pokémon</Text>
        </TouchableOpacity>
      )}
      <StatusBar style="auto" />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  image: {
    width: 200,
    height: 200,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#E63946",
    marginBottom: 5,
    textAlign: "center",
  },
  subTitle: {
    fontSize: 16,
    color: "#555",
    marginBottom: 20,
  },
  input: {
    width: "80%",
    height: 50,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: "#fff",
    marginBottom: 15,
    textAlign: "center",
    elevation: 2,
  },
  button: {
    backgroundColor: "#457B9D",
    paddingVertical: 15,
    borderRadius: 12,
    width: "80%",
    alignItems: "center",
    marginBottom: 15,
    elevation: 3,
  },
  nextButton: {
    backgroundColor: "#1D3557",
    marginTop: 15,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  feedback: {
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 10,
    textAlign: "center",
  },
});
