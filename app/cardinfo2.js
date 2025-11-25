import React from 'react';
import { ScrollView, View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function CardInfo2() {
  const router = useRouter();
  return (
    <ScrollView style={{backgroundColor:'#f3f8f4'}}>
      <View style={styles.root}>
        <Image
          source={require('../assets/temas/seca.png')}
          style={styles.imgTopo}
        />
        <Text style={styles.titulo}>Secas e Queimadas</Text>
        <Text style={styles.paragrafo}>
          As secas e queimadas têm se tornado cada vez mais frequentes no Brasil, fortemente influenciadas pelas mudanças climáticas. O aumento das temperaturas e a irregularidade das chuvas criam condições ideais para o ressecamento da vegetação e a propagação rápida do fogo.
        </Text>
        <Text style={styles.paragrafo}>
          <Text style={styles.bold}>Segundo o IPCC</Text>, eventos de seca extrema podem ser até <Text style={styles.bold}>70% mais frequentes até 2050</Text> em regiões tropicais. No Brasil, dados do <Text style={styles.bold}>INPE</Text> mostram que o número de focos de queimadas aumentou cerca de <Text style={styles.bold}>28% entre 2019 e 2023</Text>, com destaque para a Amazônia e o Cerrado, onde longos períodos de estiagem têm ampliado a área queimada.
        </Text>
        <Text style={styles.paragrafo}>
          A combinação de calor intenso, baixa umidade e vegetação seca reduz drasticamente a capacidade dos ecossistemas de se recuperarem e coloca populações inteiras em risco, principalmente em estados como Mato Grosso, Pará, Tocantins e Piauí. Em períodos mais críticos, a fumaça pode se espalhar por centenas de quilômetros, afetando a saúde da população.
        </Text>
        <Text style={styles.paragrafo}>
          Entre os principais impactos das secas e queimadas prolongadas, destacam-se:
        </Text>
        <View style={styles.lista}>
          <Text style={styles.itemLista}>• Aumento de problemas respiratórios devido à fumaça</Text>
          <Text style={styles.itemLista}>• Perdas agrícolas e pecuárias severas</Text>
          <Text style={styles.itemLista}>• Destruição de habitats e redução da biodiversidade</Text>
          <Text style={styles.itemLista}>• Queda na qualidade da água e desequilíbrio de ecossistemas</Text>
          <Text style={styles.itemLista}>• Aumento das emissões de gases de efeito estufa e aquecimento global</Text>
        </View>
        <Text style={styles.paragrafo}>
          A prevenção envolve monitoramento contínuo, controle de queimadas ilegais, preservação de áreas naturais e investimentos em técnicas agrícolas sustentáveis. A conscientização da população também é essencial para reduzir o risco e os impactos desses eventos.
        </Text>
        <TouchableOpacity style={styles.btnVoltar} onPress={() => router.back()}>
          <Text style={styles.btnVoltarText}>Voltar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { padding: 22, paddingTop: 14 },
  imgTopo: { width: '100%', height: 180, borderRadius: 14, marginBottom: 15 },
  titulo: { textAlign: 'center', fontWeight: 'bold', fontSize: 22, marginBottom: 15, color: '#1a5234' },
  paragrafo: { fontSize: 16, textAlign: 'justify', color: '#2a2a2a', marginBottom: 13, lineHeight: 22 },
  bold: { fontWeight: 'bold', color:'#14554a' },
  lista: { marginBottom: 13, marginLeft: 7 },
  itemLista: { fontSize: 15, color: '#224b38', marginBottom: 5, lineHeight: 21 },
  btnVoltar: { marginTop: 30, alignSelf: 'center', backgroundColor: '#22c55e', borderRadius: 10, paddingVertical: 10, paddingHorizontal: 32 },
  btnVoltarText: { fontWeight: 'bold', color: '#fff', fontSize: 16 }
});
