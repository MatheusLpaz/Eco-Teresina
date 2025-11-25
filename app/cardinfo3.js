import React from 'react';
import { ScrollView, View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function CardInfo3() {
  const router = useRouter();
  return (
    <ScrollView style={{backgroundColor:'#f3f8f4'}}>
      <View style={styles.root}>
        <Image
          source={require('../assets/temas/solar.png')}
          style={styles.imgTopo}
        />
        <Text style={styles.titulo}>Transição para energia limpa</Text>
        <Text style={styles.paragrafo}>
          O crescimento do uso de fontes renováveis, como energia solar e eólica, é um dos pilares para enfrentar as mudanças climáticas e promover cidades mais resilientes.
        </Text>
        <Text style={styles.paragrafo}>
          <Text style={styles.bold}>Painéis solares, eficiência energética e a substituição de combustíveis fósseis</Text> ajudam a reduzir custos, emissões e a dependência de fontes poluentes, fortalecendo a autonomia energética das regiões.
        </Text>
        <Text style={styles.paragrafo}>
          No Brasil, o uso da energia solar cresceu mais de 450% em cinco anos, tornando possível baratear contas, gerar empregos e diminuir o impacto ambiental. Municípios e lares que investem nessa transição tornam-se referência em sustentabilidade.
        </Text>
        <Text style={styles.paragrafo}>
          Entre os principais benefícios da energia limpa, destacam-se:
        </Text>
        <View style={styles.lista}>
          <Text style={styles.itemLista}>• Redução de custos a longo prazo e independência energética</Text>
          <Text style={styles.itemLista}>• Menor emissão de gases de efeito estufa</Text>
          <Text style={styles.itemLista}>• Fortalecimento da economia local com novos empregos</Text>
          <Text style={styles.itemLista}>• Menos poluição atmosférica, maior qualidade do ar</Text>
          <Text style={styles.itemLista}>• Incentivo à inovação e desenvolvimento tecnológico</Text>
        </View>
        <Text style={styles.paragrafo}>
          O avanço da transição energética depende de políticas públicas, incentivos e conscientização. Escolher energia limpa é investir no futuro das cidades e do planeta.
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
