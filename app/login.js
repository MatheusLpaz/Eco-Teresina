import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState('');

  function handleLogin() {
    if (email && senha) {
      router.replace('/tabs'); // Navega para abas após login
    } else {
      setMensagem('Preencha todos os campos.');
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Entrar</Text>
        <TextInput style={styles.input}
          placeholder="E-mail"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput style={styles.input}
          placeholder="Senha"
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
        />
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Acessar</Text>
        </TouchableOpacity>
        {mensagem !== '' && <Text style={styles.aviso}>{mensagem}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', backgroundColor:'#f2fbf6', padding:20 },
  card: { backgroundColor:'#fff', borderRadius:18, padding:28, shadowColor:'#197a4a', shadowOpacity:0.09, elevation:2 },
  title: { fontSize:26, color:'#197a4a', marginBottom:24, textAlign:'center', fontWeight:'bold' },
  input: { backgroundColor: '#eaf8ef', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, marginBottom: 16, borderWidth: 1, borderColor: '#dce9dc', fontSize:16 },
  button: { backgroundColor: '#197a4a', borderRadius: 14, paddingVertical: 14, alignItems: 'center', marginTop: 8 },
  buttonText: { color: '#fff', fontSize: 17, fontWeight: 'bold' },
  aviso: { color: '#146b40', fontSize: 16, marginTop: 15, textAlign: 'center' }
});
