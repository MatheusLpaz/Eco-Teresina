import React, { useState, useRef, useEffect } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from "react-native";

const itensOriginais = [
  { nome: "Refrigerante", src: require("../../assets/minijogo/refrigerante.png"), tipo: "Vermelho" },
  { nome: "Revista", src: require("../../assets/minijogo/revista.png"), tipo: "Azul" },
  { nome: "Restos de comida", src: require("../../assets/minijogo/restos.png"), tipo: "Marrom" },
  { nome: "Cascas de Ovo", src: require("../../assets/minijogo/cascas.png"), tipo: "Marrom" },
  { nome: "Pote", src: require("../../assets/minijogo/pote.png"), tipo: "Amarelo" },
];

const opcoes = [
  { tipo: "Verde", cor: "#18d345" },
  { tipo: "Azul", cor: "#0975f1" },
  { tipo: "Vermelho", cor: "#ed2424" },
  { tipo: "Amarelo", cor: "#f5d742" },
  { tipo: "Marrom", cor: "#a37730" },
];

// Função para embaralhar os itens
function embaralhar(array) {
  return array
    .map(item => [Math.random(), item])
    .sort((a, b) => a[0] - b[0])
    .map(el => el[1]);
}

export default function MinijogoScreen() {
  const [jogando, setJogando] = useState(false);
  const [itens, setItens] = useState([]);
  const [indice, setIndice] = useState(0);
  const [pontos, setPontos] = useState(0);
  const [erros, setErros] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [tempo, setTempo] = useState(60);
  const timerRef = useRef(null);

  function iniciar() {
    setItens(embaralhar(itensOriginais));
    setIndice(0);
    setPontos(0);
    setErros(0);
    setFeedback("");
    setTempo(60);
    setJogando(true);

    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTempo(t => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          setJogando(false);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  }

  function reiniciar() {
    iniciar();
  }

  function handleOpcao(opcaoSelecionada) {
    if (!jogando) return;
    const atual = itens[indice];
    if (opcaoSelecionada === atual.tipo) {
      setPontos(p => p + 1);
      setFeedback("✔️ Correto!");
    } else {
      setErros(e => e + 1);
      setFeedback("❌ Errou!");
    }

    setTimeout(() => {
      setFeedback("");
      if (!jogando) return;
      const novosItens = itens.filter((_, i) => i !== indice);
      if (novosItens.length === 0) {
        setItens(embaralhar(itensOriginais));
        setIndice(0);
      } else {
        setItens(novosItens);
        setIndice(Math.floor(Math.random() * novosItens.length));
      }
    }, 800);
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Tela de início
  if (!jogando && tempo === 60) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Separe o lixo corretamente</Text>
        <TouchableOpacity style={styles.btnComecar} onPress={iniciar}>
          <Text style={styles.btnComecarText}>Começar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Tela final
  if (!jogando && tempo < 60) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Tempo esgotado!</Text>
        <Text style={styles.score}>Pontos: {pontos}</Text>
        <TouchableOpacity style={styles.btnReiniciar} onPress={reiniciar}>
          <Text style={styles.btnReiniciarText}>Reiniciar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Tela do jogo
  const atual = itens[indice] || itensOriginais[0];
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Separe o lixo corretamente</Text>
      <Text style={styles.subtitle}>Tempo: {tempo}s</Text>
      <View style={styles.itemCard}>
        <Image source={atual.src} style={styles.itemImg} />
        <Text style={styles.itemNome}>{atual.nome}</Text>
      </View>
      <View style={styles.opcoesRow}>
        {opcoes.map(o => (
          <TouchableOpacity
            key={o.tipo}
            style={[styles.opcaoBtn, { backgroundColor: o.cor }]}
            onPress={() => handleOpcao(o.tipo)}
            activeOpacity={0.90}
          >
            <Text style={styles.opcaoText}>{o.tipo}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={styles.feedback}>{feedback}</Text>
      <View style={styles.infoRow}>
        <Text style={styles.pill}>Pontos: {pontos}</Text>
        <Text style={styles.pill}>Erros: {erros}</Text>
      </View>
      <TouchableOpacity style={styles.btnReiniciar} onPress={reiniciar}>
        <Text style={styles.btnReiniciarText}>Reiniciar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f8f4",
    padding: 23,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#197a4a",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    marginBottom: 14,
    color: "#333",
    textAlign: "center",
  },
  itemCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#eaf8ef",
    width: 140,
    minHeight: 120,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 20,
    padding: 16,
    shadowColor: "#197a4a",
    shadowOpacity: 0.09,
    elevation: 1,
  },
  itemImg: { width: 62, height: 62, marginBottom: 6 },
  itemNome: {
    fontSize: 16,
    color: "#197a4a",
    fontWeight: "700",
    textAlign: "center",
  },
  opcoesRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 8,
    marginBottom: 20,
    flexWrap: "wrap",
    gap: 7,
  },
  opcaoBtn: {
    borderRadius: 13,
    width: 89,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 5,
    marginVertical: 5,
  },
  opcaoText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  feedback: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#146b40",
    marginBottom: 7,
    marginTop: 6,
    minHeight: 30,
    textAlign: "center",
  },
  infoRow: { flexDirection: "row", gap: 9, marginTop: 8 },
  pill: {
    backgroundColor: "#eaf8ef",
    color: "#197a4a",
    fontWeight: "700",
    borderRadius: 18,
    paddingVertical: 5,
    paddingHorizontal: 13,
    fontSize: 15,
  },
  score: {
    fontSize: 21,
    marginBottom: 16,
    color: "#197a4a",
    textAlign: "center",
  },
  btnComecar: {
    marginTop: 30,
    backgroundColor: "#14c45a",
    borderRadius: 13,
    paddingVertical: 14,
    paddingHorizontal: 34,
  },
  btnComecarText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 18,
  },
  btnReiniciar: {
    marginTop: 20,
    backgroundColor: "#197a4a",
    borderRadius: 13,
    paddingVertical: 14,
    paddingHorizontal: 34,
  },
  btnReiniciarText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
