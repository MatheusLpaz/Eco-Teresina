import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

// Imagens: coloque-as na pasta assets/temas com nomes apropriados
const temas = [
  {
    titulo: "Secas e queimadas",
    desc: "Temperaturas elevadas ampliam períodos de seca e risco de fogo, prejudicando saúde e biodiversidade.",
    imagem: require('../assets/temas/seca.png'),
    rota: "/cardinfo2"
  },
  {
    titulo: "Transição para energia limpa",
    desc: "Painéis solares e eficiência reduzem custos e emissões, fortalecendo a resiliência das cidades.",
    imagem: require('../assets/temas/solar.png'),
    rota: "/cardinfo3"
  },
  {
    titulo: "Enchentes mais frequentes",
    desc: "Chuvas intensas e drenagem insuficiente aumentam alagamentos, afetando bairros e serviços essenciais.",
    imagem: require('../assets/temas/enchente.png'),
    rota: "/cardinfo4"
  }
];

export default function SobreTemaScreen() {
  const router = useRouter();

  return (
    <ScrollView style={{ backgroundColor: "#f3f8f4" }}>
      <View style={styles.root}>
        <View style={styles.tituloBox}>
          <Text style={styles.tituloTema}><Text style={{fontWeight:'bold'}}>Mudanças Climáticas</Text></Text>
        </View>
        <View style={styles.temasRow}>
          {temas.map((tema, idx) => (
            <View key={idx} style={styles.temaCard}>
              <Image source={tema.imagem} style={styles.temaImg} />
              <Text style={styles.temaTitulo}>{tema.titulo}</Text>
              <Text style={styles.temaDesc}>{tema.desc}</Text>
              <TouchableOpacity style={styles.cardBtn} onPress={() => router.push(tema.rota)}>
                <Text style={styles.cardBtnText}>Saiba Mais</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
        <View style={styles.dicaFinal}>
          <Text style={styles.dicaText}>
            Curiosidade: Reduzir 10% no uso de energia em casa pode evitar centenas de quilos de CO₂ por ano, dependendo do consumo local.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { padding: 18 },
  tituloBox: { backgroundColor: '#eaf8ef', borderRadius: 16, padding: 15, marginBottom: 19 },
  tituloTema: { fontSize: 20, color: '#197a4a' },
  temasRow: { flexDirection: 'column', gap: 19 },
  temaCard: { backgroundColor: '#fff', borderRadius: 17, marginBottom: 14, shadowColor: '#197a4a', shadowOpacity: 0.07, elevation: 1, paddingBottom: 18 },
  temaImg: { width: '100%', height: 170, borderTopLeftRadius: 17, borderTopRightRadius: 17, marginBottom: 5 },
  temaTitulo: { fontWeight: 'bold', fontSize: 16, color: '#222', marginVertical: 7, marginHorizontal: 12 },
  temaDesc: { fontSize: 14, color: '#555', marginBottom: 12, marginHorizontal: 12 },
  cardBtn: { backgroundColor: '#22c55e', borderRadius: 8, paddingVertical: 10, alignItems: 'center', marginHorizontal: 12 },
  cardBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  dicaFinal: { backgroundColor: '#f9fcf6', borderRadius: 10, marginVertical: 15, padding: 11 },
  dicaText: { color: '#22643d', fontSize: 13 }
});
