import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function GraficosScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Emissões Urbanas e Impactos</Text>
      <Text style={styles.subtitle}>Situação em Teresina e dicas rápidas</Text>
      <Text style={styles.text}>
        Emissões mensais estimadas por capita (kg de CO₂) nos últimos 6 meses.
        A meta local pode ser acompanhada por gráficos (considere bibliotecas como react-native-chart-kit).
      </Text>
      <Text style={styles.subtitle}>Dicas para reduzir emissões</Text>
      <View style={styles.box}>
        <Text style={styles.dica}><Text style={styles.dicaBold}>Banho 5 minutos:</Text> economize até 60 L de água por dia.</Text>
        <Text style={styles.dica}><Text style={styles.dicaBold}>Desligue na tomada:</Text> standby pode consumir 5–10% da sua conta de luz.</Text>
        <Text style={styles.dica}><Text style={styles.dicaBold}>Separe recicláveis:</Text> alumínio reciclado economiza até 95% de energia.</Text>
        <Text style={styles.dica}><Text style={styles.dicaBold}>1 dia sem carro:</Text> menos 2–4 kg co₂ por trajeto urbano.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 22, backgroundColor: '#f8fafc' },
  title: { fontSize: 20, color: '#22c55e', fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  subtitle: { fontSize: 16, fontWeight: 'bold', color: '#2563eb', marginTop: 10, marginBottom: 4 },
  text: { fontSize: 15, color: '#333', marginBottom: 10 },
  box: { marginTop: 12, marginBottom: 16 },
  dica: { marginBottom: 8, fontSize: 15, color: '#25632b' },
  dicaBold: { fontWeight: 'bold', color: '#22c55e' }
});
