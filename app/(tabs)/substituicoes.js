import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, Dimensions } from 'react-native';

// Coloque o ícone de troca em assets/icons/swap.png ou ajuste o caminho
const dicas = [
  {
    categoria: "Transporte",
    titulo: "Carro (uso diário)",
    desc: "Troque parte das viagens por ônibus ou bicicleta.",
    economia: "480 kg CO₂/ano",
    icone: require('../../assets/dicas/carro.png'),
  },
  {
    categoria: "Energia",
    titulo: "Chuveiro elétrico longo",
    desc: "Reduza o tempo ou use ducha econômica.",
    economia: "180 kg CO₂/ano",
    icone: require('../../assets/dicas/chuveiro.png'),
  },
  {
    categoria: "Resíduos",
    titulo: "Descarte de resíduos orgânicos",
    desc: "Aproveite compostagem doméstica ou comunitária.",
    economia: "90 kg CO₂/ano",
    icone: require('../../assets/dicas/lixo.png'),
  },
  {
    categoria: "Alimentação",
    titulo: "Carnes vermelhas (frequente)",
    desc: "Substitua por frango, ovos ou refeições vegetarianas.",
    economia: "300 kg CO₂/ano",
    icone: require('../../assets/dicas/prato.png'),
  },
  {
    categoria: "Resíduos",
    titulo: "Sacolas plásticas",
    desc: "Leve ecobags reutilizáveis nas compras.",
    economia: "25 kg CO₂/ano",
    icone: require('../../assets/dicas/sacola.png'),
  },
];

const deviceWidth = Dimensions.get("window").width;
const cardMaxWidth = deviceWidth < 500 ? "100%" : 440;

export default function SubstituicoesScreen() {
  return (
    <ScrollView style={{ backgroundColor: '#f3f8f4' }}>
      <View style={styles.root}>
        {/* Cabeçalho verde elegante */}
        <View style={styles.topInfo}>
          <Image source={require('../../assets/sub/trocar.png')} style={styles.topIcon} />
          <View style={{ flex: 1 }}>
            <Text style={styles.topTitle}>Substituição de Itens Poluentes</Text>
            <Text style={styles.topDesc}>Compare alternativas e reduza suas emissões anuais em Teresina.</Text>
          </View>
        </View>
        {/* Cards */}
        <View style={styles.lista}>
          {dicas.map((item, idx) => (
            <View key={idx} style={[styles.card, { maxWidth: cardMaxWidth }]}>
              <View style={styles.row}>
                <Image source={item.icone} style={styles.icone} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitulo}>{item.titulo}</Text>
                  <Text style={styles.cardDesc}>{item.desc}</Text>
                </View>
                <View style={styles.economiaPill}>
                  <Text style={styles.economiaTexto}>{item.economia}</Text>
                </View>
              </View>
              <Text style={styles.categoria}>{item.categoria}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.rodape}>
          As economias são estimativas aproximadas.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { padding: 9, paddingTop: 18 },
  topInfo: {
    backgroundColor: '#eaf8ef',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 13,
    padding: 13,
    marginBottom: 19,
    gap: 13,
    width: "100%",
  },
  topIcon: { width: 38, height: 38, marginRight: 10, tintColor: '#173' },
  topTitle: { fontSize: 17, fontWeight: 'bold', color: '#173b25', marginBottom: 4 },
  topDesc: { color: '#2a403d', fontSize: 14 },
  lista: { marginTop: 7, alignItems: "center" },
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    marginBottom: 13,
    padding: 12,
    width: "100%",
    alignSelf: "center",
    shadowColor: '#245234',
    shadowOpacity: 0.06,
    elevation: 1,
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  icone: { width: 38, height: 38, marginRight: 14, resizeMode: 'contain' },
  cardTitulo: { fontWeight: 'bold', fontSize: 15, color: '#168151', marginBottom: 2 },
  cardDesc: { fontSize: 13, color: '#444', marginBottom: 5 },
  economiaPill: {
    backgroundColor: '#eaf8ef',
    borderRadius: 8,
    paddingHorizontal: 7,
    paddingVertical: 3,
    marginLeft: 7,
    alignSelf: 'flex-start',
  },
  economiaTexto: { fontWeight: 'bold', fontSize: 13, color: '#197a4a' },
  categoria: { fontSize: 12, color: '#79ad7c', fontWeight: 'bold', marginTop: 4, marginLeft: 10 },
  rodape: { color: '#627f6b', textAlign: 'right', fontSize: 12, marginTop: 10, width: "100%" }
});
