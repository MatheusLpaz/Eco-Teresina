import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView
} from 'react-native';

export default function CalculadoraScreen() {
  const [km, setKm] = useState('');
  const [consumo, setConsumo] = useState('');
  const [frequencia, setFrequencia] = useState('');
  const [descartes, setDescartes] = useState('');
  const [resultado, setResultado] = useState(null);

  const calcularEmissao = () => {
    let total = 0;
    total += parseFloat(km || 0) * 0.21;
    total += parseFloat(consumo || 0) * 0.13;
    total += parseFloat(frequencia || 0) * 2;
    total += parseFloat(descartes || 0) * 0.5;
    setResultado(total.toFixed(2));
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <Text style={styles.title}>Calculadora Ecológica</Text>
          <Text style={styles.subtitle}>Estime suas emissões mensais</Text>

          <Text style={styles.label}>Deslocamento por mês (km):</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={km}
            onChangeText={setKm}
            placeholder="Ex: 300"
          />

          <Text style={styles.label}>Consumo mensal (kWh):</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={consumo}
            onChangeText={setConsumo}
            placeholder="Ex: 100"
          />

          <Text style={styles.label}>Frequência de transporte público (semana):</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={frequencia}
            onChangeText={setFrequencia}
            placeholder="Ex: 5"
          />

          <Text style={styles.label}>Descarte inadequado (vezes/mês):</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={descartes}
            onChangeText={setDescartes}
            placeholder="Ex: 2"
          />

          <TouchableOpacity style={styles.button} onPress={calcularEmissao}>
            <Text style={styles.buttonText}>Calcular</Text>
          </TouchableOpacity>

          {resultado && (
            <View style={styles.resultBox}>
              <Text style={styles.resultTitle}>Suas emissões estimadas:</Text>
              <Text style={styles.resultValue}>{resultado} kg CO₂/mês</Text>
              <Text style={styles.dica}>
                Confira alternativas para reduzir suas emissões!
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f3f7f4',
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 22,
    marginBottom: 20,
    shadowColor: '#197a4a',
    shadowOpacity: 0.09,
    shadowRadius: 6,
    elevation: 2,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#197a4a',
    marginBottom: 6,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#6b8174',
    marginBottom: 18,
    textAlign: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
    color: '#197a4a',
  },
  input: {
    backgroundColor: '#eaf8ef',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 9,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#dce9dc',
    fontSize: 14,
  },
  button: {
    backgroundColor: '#197a4a',
    borderRadius: 14,
    paddingVertical: 13,
    alignItems: 'center',
    marginVertical: 14,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  resultBox: {
    backgroundColor: '#eaf8ef',
    borderRadius: 13,
    padding: 14,
    marginTop: 10,
    alignItems: 'center',
  },
  resultTitle: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#197a4a',
  },
  resultValue: {
    color: '#22c55e',
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 8,
  },
  dica: {
    color: '#0e7490',
    marginTop: 4,
    fontSize: 14,
    textAlign: 'center',
  },
});
