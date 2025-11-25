import { View, Text, StyleSheet, Image } from 'react-native';
import { Link, Slot } from "expo-router";

// Use os caminhos exatos conforme organizados nos assets!
const menuIcons = [
  require('../assets/menu-icon/inicio.png'),
  require('../assets/menu-icon/denuncia.png'),
  require('../assets/menu-icon/consientizacao.png'), // Corrigido o nome
  require('../assets/menu-icon/arvores.png'),
  require('../assets/menu-icon/calculadora.png'),
  require('../assets/menu-icon/game.png')
];
const menuLabels = [
  { label: "Menu", route: "/" },
  { label: "Denúncias", route: "/denuncias" },
  { label: "Cards", route: "/cards" },
  { label: "Árvores", route: "/arvores" },
  { label: "Calculadora", route: "/calculadora" },
  { label: "Minijogo", route: "/minijogo" }
];

export default function Layout() {
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.header}>
        <Text style={styles.title}>Eco Teresina</Text>
        <ScrollMenu />
      </View>
      <Slot />
    </View>
  );
}

function ScrollMenu() {
  return (
    <View style={styles.menuRow}>
      {menuLabels.map((tab, i) => (
        <Link key={tab.route} href={tab.route} style={styles.menuBtn}>
          <View style={styles.iconBtnRow}>
            <Image source={menuIcons[i]} style={styles.menuIcon} />
            <Text style={styles.menuBtnLabel}>{tab.label}</Text>
          </View>
        </Link>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#eaf8ef',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderColor: '#dce9dc',
    minHeight: 60,
    flexWrap: 'wrap',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#197a4a',
    marginRight: 15,
    marginBottom: 6,
  },
  menuRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginLeft: 2,
  },
  menuBtn: {
    paddingVertical: 6,
    paddingHorizontal: 13,
    borderRadius: 12,
    backgroundColor: '#fff',
    marginHorizontal: 3,
    marginVertical: 3,
    alignItems: 'center',
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#dce9dc',
    textDecorationLine: 'none'
  },
  iconBtnRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIcon: {
    width: 19,
    height: 19,
    marginRight: 4,
    resizeMode: "contain"
  },
  menuBtnLabel: {
    color: '#197a4a',
    fontWeight: 'bold',
    fontSize: 16
  }
});
