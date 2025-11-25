import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function MenuHeader() {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.headerLeft}>
        {/* Ícone de menu/lista */}
        <Image
          source={require('../assets/menu/menu-icon.png')} // seu ícone de menu
          style={styles.headerIcon}
        />
        <View>
          <Text style={styles.headerTitle}>Menu Principal</Text>
          <Text style={styles.headerSubtitle}>Escolha um tema para começar</Text>
        </View>
      </View>
      <View style={styles.headerLocation}>
        <Image
          source={require('../assets/menu/pino.png')} // seu ícone de localização
          style={styles.locationIcon}
        />
        <Text style={styles.locationText}>Teresina, PI</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: "#eaf8ef",
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginVertical: 8,
    elevation:1
  },
  headerLeft: { flexDirection: "row", alignItems: "center", gap: 13 },
  headerIcon: { width: 33, height: 33, marginRight: 14 },
  headerTitle: { fontWeight: "bold", fontSize: 18, color: "#185c41" },
  headerSubtitle: { color: "#2d423a", fontSize: 15, marginTop: 3 },
  headerLocation: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#234b81",
    borderRadius: 16,
    paddingHorizontal: 15,
    paddingVertical: 6,
    gap:5
  },
  locationIcon: { width:18, height:18, tintColor:'#fff', marginRight:4 },
  locationText: { color: "#fff", fontWeight: "bold", fontSize: 15 }
});
