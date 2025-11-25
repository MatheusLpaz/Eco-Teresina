import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { Link } from "expo-router";
import MenuHeader from '../../components/MenuHeader';

const cards = [
  {
    nome: "Conscientização",
    descricao: "Dicas rápidas para o dia a dia.",
    imagem: require('../../assets/menu/conscientizacao.png'),
    rota: "/cards"
  },
  {
    nome: "Sobre o Tema",
    descricao: "Entenda os impactos ambientais locais.",
    imagem: require('../../assets/menu/sobre.png'),
    rota: "/cardinfo"
  },
  {
    nome: "Substituições que reduzem CO₂",
    descricao: "Trocas simples para reduzir emissões.",
    imagem: require('../../assets/menu/substituicoes.png'),
    rota: "/substituicoes"
  },
  {
    nome: "Mini Jogo",
    descricao: "Desafios rápidos e educativos.",
    imagem: require('../../assets/menu/minijogo.png'),
    rota: "/minijogo"
  },
  {
    nome: "Calculadora",
    descricao: "Estime sua pegada de carbono.",
    imagem: require('../../assets/menu/calculadora.png'),
    rota: "/calculadora"
  },
  {
    nome: "Adoção de Árvores",
    descricao: "Adote e acompanhe uma árvore.",
    imagem: require('../../assets/menu/arvores.png'),
    rota: "/arvores"
  },
  {
    nome: "Denunciar Descarte",
    descricao: "Reporte descartes irregulares.",
    imagem: require('../../assets/menu/denuncia.png'),
    rota: "/denuncias"
  },
  {
    nome: "Estudo Hídrico",
    descricao: "Uso consciente da água.",
    imagem: require('../../assets/menu/hidrico.png'),
    rota: "/cardinfo2"
  }
];

const screenWidth = Dimensions.get('window').width;
let numColumns = 2;
if (screenWidth >= 900) numColumns = 4;
else if (screenWidth >= 600) numColumns = 3;

const cardMargin = 10;
const cardWidth = (screenWidth - (numColumns + 1) * cardMargin - 36) / numColumns;

export default function MenuScreen() {
  return (
    <ScrollView style={{ backgroundColor: '#f3f8f4' }}>
      <View style={styles.root}>
        <MenuHeader />
        <View style={styles.cardHighlight}>
          <Text style={styles.menuTitle}>Menu Principal</Text>
          <Text style={styles.menuText}>Escolha um tema para começar</Text>
        </View>
        <View style={styles.cardInfo}>
          <Text style={styles.infoTitle}>Mensagem do Dia</Text>
          <Text style={styles.infoText}>Hidrate-se e plante uma muda: duas atitudes que refrescam Teresina.</Text>
        </View>
        <View style={styles.cardGrid}>
          {cards.map((card, i) => (
            <View key={i} style={[styles.menuCard, { width: cardWidth, margin: cardMargin / 2 }]}>
              <Image source={card.imagem} style={styles.menuImg} />
              <View style={styles.cardInner}>
                <Text style={styles.cardNome}>{card.nome}</Text>
                <Text style={styles.cardDesc}>{card.descricao}</Text>
                <View style={styles.cardBtnWrap}>
                  <Link href={card.rota} asChild>
                    <TouchableOpacity style={styles.cardBtn}>
                      <Text style={styles.cardBtnText}>Abrir</Text>
                    </TouchableOpacity>
                  </Link>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { padding: 18 },
  cardHighlight: { backgroundColor: '#eaf8ef', borderRadius: 15, padding: 18, marginBottom: 16 },
  menuTitle: { fontWeight: 'bold', fontSize: 17, marginBottom: 7, color: '#147247' },
  menuText: { color: '#444', fontSize: 15 },
  cardInfo: { backgroundColor: '#eaf8ef', borderRadius: 13, padding: 14, marginBottom: 22 },
  infoTitle: { fontWeight: 'bold', fontSize: 15 },
  infoText: { fontSize: 15, color: '#126992' },
  cardGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-start', marginHorizontal: -5 },
  menuCard: {
    backgroundColor: '#fff',
    borderRadius: 17,
    marginBottom: 18,
    shadowColor: '#0a3b2e',
    shadowOpacity: 0.04,
    elevation: 2,
    overflow: 'hidden'
  },
  menuImg: { width: '100%', height: 95, borderTopLeftRadius: 17, borderTopRightRadius: 17 },
  cardInner: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'stretch',
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 14
  },
  cardNome: { fontWeight: 'bold', fontSize: 16, color: '#197a4a', marginBottom: 7 },
  cardDesc: {
    fontSize: 14,
    color: '#444',
    minHeight: 38,
    marginBottom: 8,
    flexShrink: 1
  },
  cardBtnWrap: {
    flex: 1,
    justifyContent: 'flex-end'
  },
  cardBtn: {
    backgroundColor: '#22c55e',
    borderRadius: 9,
    paddingVertical: 11,
    alignItems: 'center',
    marginTop: 8,
    width: '100%',
  },
  cardBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 17 }
});
