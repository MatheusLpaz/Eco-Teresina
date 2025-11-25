import React, { useState, useEffect } from 'react';
import {
  StyleSheet, View, Text, FlatList, TouchableOpacity, Image, ScrollView, Dimensions, SafeAreaView
} from 'react-native';

const speciesData = [
  {
    name: "Ipê Amarelo",
    desc: "Árvore nativa com floração marcante e boa sombra.",
    img: "https://mondiniplantas.cdn.magazord.com.br/img/2025/05/produto/7043/pe-de-ipe-amarelo.jpg?ims=425x425",
    shadow: "7/10",
    maintenance: "Baixa",
  },
  {
    name: "Cajueiro",
    desc: "Frutífera que gera sombra e frutos, ótima para educação ambiental.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6wgIlVtil2MsjrQ--0NgIf6c8yv_3-sxOWg&s",
    shadow: "6/10",
    maintenance: "Baixa",
  },
  {
    name: "Oitizeiro",
    desc: "Copa densa, excelente para sombreamento urbano.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvEeMnfyTBXMNM8FubPBwcZ6mUzzHTP1xDEg&s",
    shadow: "9/10",
    maintenance: "Média",
  },
  {
    name: "Mangueira",
    desc: "Boa sombra e retenção de umidade.",
    img: "https://natybecattini.com.br/wp-content/uploads/2020/03/pe-de-manga-conto-natalia-becattini.webp",
    shadow: "8/10",
    maintenance: "Média",
  },
];

const adoptionStatus = [
  {
    name: "Ipê Amarelo",
    location: "Parque Potycabana",
    status: "Plantado há 2 meses",
    nextAction: "Rega amanhã",
  },
  {
    name: "Oitizeiro",
    location: "Vila Operária",
    status: "Preparando solo",
    nextAction: "Plantio em 5 dias",
  },
];

export default function App() {
  const [selectedSpecies, setSelectedSpecies] = useState(null);
  const [isWide, setIsWide] = useState(Dimensions.get('window').width > 700);

  useEffect(() => {
    const onChange = ({ window }) => setIsWide(window.width > 700);
    Dimensions.addEventListener('change', onChange);
    return () => Dimensions.removeEventListener('change', onChange);
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f7faf9" }}>
      <ScrollView style={{ flex: 1 }}>
        <View style={[styles.layout, { flexDirection: isWide ? 'row' : 'column' }]}>
          {/* Painel Esquerdo */}
          <View style={[styles.leftPanel, { marginRight: isWide ? 10 : 0, marginBottom: isWide ? 0 : 12 }]}>
            <View style={styles.card}>
              <Text style={styles.panelTitle}>Espécie selecionada</Text>
              <View style={styles.treeImgBox}>
                {!selectedSpecies ? (
                  <Text style={styles.placeholder}>Escolha uma árvore</Text>
                ) : (
                  <Image
                    source={{ uri: selectedSpecies.img }}
                    style={styles.treeImg}
                    resizeMode="cover"
                  />
                )}
              </View>
              <View style={styles.treeInfo}>
                <Text style={styles.treeName}>
                  {selectedSpecies?.name || "Nome da árvore"}
                </Text>
                <Text style={styles.treeDesc}>
                  {selectedSpecies?.desc || "Descrição resumida da espécie, conforme seleção."}
                </Text>
              </View>
              <Text style={styles.sub}>Comparação rápida</Text>
              <View style={styles.table}>
                <View style={styles.tableRowHeader}>
                  <Text style={styles.tableHeader}>Espécie</Text>
                  <Text style={styles.tableHeader}>Sombra</Text>
                  <Text style={styles.tableHeader}>Manutenção</Text>
                </View>
                {speciesData.slice(0, 3).map(e => (
                  <View style={styles.tableRow} key={e.name}>
                    <Text style={styles.tableCell}>{e.name}</Text>
                    <Text style={styles.tableCell}>{e.shadow}</Text>
                    <Text style={styles.tableCell}>{e.maintenance}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          {/* Painel Direito */}
          <View style={styles.rightPanel}>
            <View style={styles.card}>
              <Text style={styles.title}>Adoção de Árvores — Redução de Calor</Text>
              <Text style={styles.muted}>Escolha uma espécie nativa para aumentar sombra e reduzir o calor em Teresina.</Text>
            </View>
            <View style={styles.card}>
              <View style={styles.speciesHeader}>
                <Text style={styles.sectionTitle}>Espécies recomendadas</Text>
                <View style={styles.filters}>
                  <Text style={[styles.pill, styles.pillSelected]}>Nativas</Text>
                  <Text style={styles.pill}>Baixa manutenção</Text>
                </View>
              </View>
              <FlatList
                data={speciesData}
                keyExtractor={(item) => item.name}
                horizontal
                contentContainerStyle={styles.speciesList}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={[
                      styles.speciesCard,
                      selectedSpecies?.name === item.name && styles.speciesCardSelected,
                    ]}
                    onPress={() => setSelectedSpecies(item)}
                    activeOpacity={0.8}
                  >
                    <Image source={{ uri: item.img }} style={styles.speciesPhoto} resizeMode="cover" />
                    <View style={styles.specInfo}>
                      <Text style={styles.specName}>{item.name}</Text>
                      <Text style={styles.specDesc}>{item.desc}</Text>
                      <View style={styles.badges}>
                        <Text style={styles.badge}>Sombra: {item.shadow}</Text>
                        <Text style={styles.badge}>Manutenção {item.maintenance.toLowerCase()}</Text>
                      </View>
                    </View>
                    <View style={styles.btnAdopt}>
                      <Text style={styles.btnAdoptText}>Ver</Text>
                    </View>
                  </TouchableOpacity>
                )}
                showsHorizontalScrollIndicator={false}
              />
            </View>
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Fluxo de adoção</Text>
              <View style={styles.steps}>
                <Text style={[styles.step, styles.stepActive]}>1. Escolher espécie</Text>
                <Text style={styles.step}>2. Compromisso</Text>
                <Text style={styles.step}>3. Confirmação</Text>
              </View>
            </View>
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Status de adoção</Text>
              <View style={styles.table}>
                <View style={styles.tableRowHeader}>
                  <Text style={styles.tableHeader}>Espécie</Text>
                  <Text style={styles.tableHeader}>Local</Text>
                  <Text style={styles.tableHeader}>Status</Text>
                  <Text style={styles.tableHeader}>Próxima ação</Text>
                </View>
                {adoptionStatus.map(row => (
                  <View style={styles.tableRow} key={row.name}>
                    <Text style={styles.tableCell}>{row.name}</Text>
                    <Text style={styles.tableCell}>{row.location}</Text>
                    <Text style={styles.tableCell}>{row.status}</Text>
                    <Text style={styles.tableCell}>{row.nextAction}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const green = "#218e3d";
const lightGreen = "#eafaf2";
const mutedGray = "#555";
const border = "#e4ebe6";

const styles = StyleSheet.create({
  layout: {
    width: '100%',
    minHeight: 550,
    padding: 8,
    backgroundColor: "#f7faf9",
    flex: 1,
  },
  leftPanel: {
    flex: 1,
    minWidth: 0,
  },
  rightPanel: {
    flex: 2,
    minWidth: 0,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 13,
    padding: 13,
  },
  panelTitle: {
    fontSize: 18,
    color: green,
    fontWeight: "bold",
    marginBottom: 12,
  },
  treeImgBox: {
    minHeight: 120,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 5,
    width: "100%",
  },
  treeImg: {
    width: "93%",
    aspectRatio: 1.7,
    borderRadius: 11,
    marginBottom: 5,
    backgroundColor: "#f0f0f0"
  },
  placeholder: {
    fontSize: 15,
    color: "#999",
    textAlign: "center",
    padding: 18,
  },
  treeInfo: {
    marginBottom: 10,
  },
  treeName: {
    color: green,
    fontSize: 17,
    fontWeight: "bold",
    marginBottom: 5,
    marginTop: 3
  },
  treeDesc: {
    color: mutedGray,
    fontSize: 14,
  },
  sub: {
    color: "#276031",
    fontSize: 15,
    marginTop: 13,
    marginBottom: 6,
    fontWeight: "bold"
  },
  speciesHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 2,
    flexWrap: 'wrap',
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: green,
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#276031",
    marginBottom: 7,
  },
  muted: {
    color: mutedGray,
    fontSize: 14,
  },
  filters: {
    flexDirection: "row",
    gap: 6,
    flexWrap: 'wrap',
  },
  pill: {
    borderRadius: 14,
    backgroundColor: lightGreen,
    color: green,
    paddingVertical: 4,
    paddingHorizontal: 13,
    marginLeft: 5,
    fontSize: 14,
    fontWeight: "bold",
    overflow: "hidden"
  },
  pillSelected: {
    backgroundColor: green,
    color: "#fff",
  },
  speciesList: {
    paddingVertical: 5,
    gap: 7
  },
  speciesCard: {
    backgroundColor: "#f8fefb",
    borderRadius: 12,
    marginRight: 10,
    padding: 10,
    alignItems: "center",
    width: 150,
    shadowColor: "#000",
    shadowOpacity: 0.09,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 2,
    borderColor: "transparent",
    marginBottom: 5,
  },
  speciesCardSelected: {
    borderColor: green,
    shadowOpacity: 0.18,
  },
  speciesPhoto: {
    width: "100%",
    aspectRatio: 1.2,
    borderRadius: 8,
    marginBottom: 6,
    backgroundColor: "#eee",
  },
  specInfo: {
    width: "100%",
    alignItems: "center",
  },
  specName: {
    color: "#276031",
    fontWeight: "bold",
    fontSize: 14,
    marginBottom: 2,
  },
  specDesc: {
    color: "#45805e",
    fontSize: 12,
    textAlign: "center",
    marginBottom: 6,
  },
  badges: {
    flexDirection: "row",
    marginBottom: 2,
    gap: 4,
    justifyContent: "center",
    alignItems: "center",
    flexWrap: 'wrap',
  },
  badge: {
    backgroundColor: "#88e6af20",
    color: green,
    borderRadius: 8,
    fontSize: 11,
    paddingHorizontal: 5,
    paddingVertical: 1,
    marginRight: 4,
    fontWeight: "500"
  },
  btnAdopt: {
    backgroundColor: green,
    borderRadius: 13,
    marginTop: 7,
    paddingVertical: 3,
    paddingHorizontal: 16,
  },
  btnAdoptText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 13,
  },
  steps: {
    flexDirection: "row",
    gap: 8,
    marginTop: 8,
    flexWrap: 'wrap',
  },
  step: {
    backgroundColor: lightGreen,
    color: green,
    borderRadius: 8,
    fontWeight: "500",
    fontSize: 13,
    paddingVertical: 4,
    paddingHorizontal: 9,
    marginRight: 3,
  },
  stepActive: {
    backgroundColor: green,
    color: "#fff",
  },
  table: {
    width: "100%",
    marginTop: 6,
  },
  tableRowHeader: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: border,
    paddingBottom: 2,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: border,
    paddingVertical: 2,
  },
  tableHeader: {
    flex: 1,
    color: "#4fa62d",
    fontWeight: "bold",
    fontSize: 12,
  },
  tableCell: {
    flex: 1,
    color: "#224",
    fontSize: 11,
  }
});
