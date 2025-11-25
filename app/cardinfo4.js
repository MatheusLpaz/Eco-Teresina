import React from 'react';
import { ScrollView, View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function CardInfo4() {
  const router = useRouter();
  return (
    <ScrollView style={{backgroundColor:'#f3f8f4'}}>
      <View style={styles.root}>
        <Image
          source={require('../assets/temas/enchente.png')}
          style={styles.imgTopo}
        />
        <Text style={styles.titulo}>Enchentes mais frequentes</Text>
        <Text style={styles.paragrafo}>
          Nos últimos anos, as enchentes têm se tornado cada vez mais comuns em diversas cidades brasileiras, especialmente em áreas urbanas com drenagem insuficiente e ocupação desordenada. Esse aumento está ligado a fatores como mudanças climáticas, desmatamento e expansão urbana próxima a rios e áreas de risco.
        </Text>
        <Text style={styles.paragrafo}>
          Segundo dados do <Text style={styles.bold}>CEMADEN</Text>, o número de municípios afetados por enchentes aumentou cerca de <Text style={styles.bold}>35% entre 2010 e 2023</Text>. Relatórios do <Text style={styles.bold}>IPCC</Text> indicam que eventos extremos de chuva poderão se tornar até <Text style={styles.bold}>2 vezes mais intensos até 2050</Text> em regiões tropicais.
        </Text>
        <Text style={styles.paragrafo}>
          No Brasil, mais de <Text style={styles.bold}>8,2 milhões de pessoas</Text> vivem em áreas suscetíveis a inundações periódicas (IBGE – 2022). Em estados do Nordeste, como o Piauí, o assoreamento dos rios, o descarte inadequado de lixo e a falta de infraestrutura aumentam significativamente os riscos.
        </Text>
        <Text style={styles.paragrafo}>
          Entre os principais impactos das enchentes, destacam-se:
        </Text>
        <View style={styles.lista}>
          <Text style={styles.itemLista}>• Perda de moradias e bens materiais</Text>
          <Text style={styles.itemLista}>• Interrupção de estradas e serviços essenciais</Text>
          <Text style={styles.itemLista}>• Contaminação da água e aumento de doenças como leptospirose</Text>
          <Text style={styles.itemLista}>• Danos à economia local e ao comércio</Text>
          <Text style={styles.itemLista}>• Deslocamento de famílias e aumento do número de desabrigados</Text>
        </View>
        <Text style={styles.paragrafo}>
          A redução dos impactos passa por melhorias no sistema de drenagem, reflorestamento de áreas degradadas, proteção das margens dos rios e ações de conscientização para que a população compreenda os riscos e saiba como agir em situações de emergência.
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
