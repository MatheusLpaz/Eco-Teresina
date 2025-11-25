import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
} from "react-native";
import { DicasRapidas } from "../../components/DicasRapidas"; // ajuste o caminho se estiver em outra pasta
import { useRouter } from "expo-router";

const windowWidth = Dimensions.get("window").width;

export default function ConscientizacaoScreen() {
  const [mostrarDicas, setMostrarDicas] = useState(false);
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("todos");
  const router = useRouter();

  const isSmall = windowWidth < 375;

  return (
    <ScrollView style={{ backgroundColor: "#f3f8f4" }}>
      <View style={styles.root}>
        {/* Cabeçalho / Card destaque */}
        <View style={[styles.highlightBox, isSmall && styles.cardSmall]}>
          <Text style={[styles.title, isSmall && styles.titleSmall]}>
            <Text style={{ fontWeight: "bold" }}>
              Conscientização — Visão Geral
            </Text>
          </Text>
          <Text style={[styles.desc, isSmall && styles.descSmall]}>
            Entenda a situação atual e o impacto de pequenas mudanças em
            Teresina.
          </Text>
          <View style={styles.btnRow}>
            <TouchableOpacity
              style={styles.btnGreen}
              onPress={() => setMostrarDicas(true)}
            >
              <Text style={styles.btnText}>Começar dicas</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.btnWhite}
              onPress={() => router.push("/cardinfo")}
            >
              <Text style={styles.btnText2}>Explorar temas</Text>
            </TouchableOpacity>
          </View>
        </View>
        {!mostrarDicas && (
          <>
            {/* Indicadores/Gráficos */}
            <View style={styles.indicadoresRow}>
              <Text style={styles.indicTitle}>Onde estamos hoje?</Text>
              <Text style={styles.indicDesc}>
                Indicadores estimados de emissões urbanas (kg CO₂: per capita,
                últimos 6 meses).
              </Text>
              <View style={styles.markerRow}>
                <Text style={[styles.marker, { backgroundColor: "#18d345" }]} />
                <Text style={styles.markerLabel}>Emissões mensais</Text>
                <Text
                  style={[
                    styles.marker,
                    { backgroundColor: "#6b949c", marginLeft: 17 },
                  ]}
                />
                <Text style={styles.markerLabel}>Meta local</Text>
              </View>
            </View>
            <View style={styles.boxChart}>
              <Text style={styles.chartTitle}>
                Emissões de CO₂ por pessoa no Brasil
              </Text>
              <Text style={styles.chartDesc}>
                Em toneladas (t) de CO₂ (GWP-AR5)
              </Text>
              <Image
                source={require("../../assets/graficos/emissao.png")}
                style={styles.imgChart}
              />
            </View>
            <Text style={styles.subSectionTitle}>
              Impacto se todos mudarem hábitos
            </Text>
            <View style={[styles.impactRow, isSmall && { flexWrap: "wrap" }]}>
              <View style={[styles.impactBox, isSmall && { width: "100%", marginBottom:8 }]}>
                <Text>Atual</Text>
                <Image
                  source={require("../../assets/graficos/atual.png")}
                  style={styles.imgImpact}
                />
                <Text style={styles.percent}>-35%</Text>
                <Text style={styles.caption}>média de emissões</Text>
              </View>
              <View style={[styles.impactBox, isSmall && { width: "100%", marginBottom:8 }]}>
                <Text>Todos adotando hábitos</Text>
                <Image
                  source={require("../../assets/graficos/todos.png")}
                  style={styles.imgImpact}
                />
                <Text style={styles.kg}>-40 kg</Text>
                <Text style={styles.caption}>CO₂/mês por pessoa</Text>
              </View>
              <View style={[styles.impactBox, isSmall && { width: "100%" }]}>
                <Text style={styles.plus}>+2 h</Text>
                <Text style={styles.caption}>de ar mais fresco/semana</Text>
              </View>
            </View>
            <Text style={styles.greyCaption}>
              Descrição dos gráficos: valores em kg CO₂; por categoria e
              projeções caso hábitos sustentáveis sejam adotados.
            </Text>
            <Text style={styles.sectionTitle}>Curiosidades rápidas</Text>
            <View style={[styles.pillRow, isSmall && { flexWrap: "wrap" }]}>
              <View style={[styles.pillBox, isSmall && styles.pillBoxSmall]}>
                <Image
                  source={require("../../assets/curiosidade/chuveiro.png")}
                  style={{ width: 24, height: 24, marginBottom: 4 }}
                />
                <Text style={styles.pillTitle}>Banho 5 minutos</Text>
                <Text style={styles.pillDesc}>
                  Pode economizar até 60 L de água por dia.
                </Text>
              </View>
              <View style={[styles.pillBox, isSmall && styles.pillBoxSmall]}>
                <Image
                  source={require("../../assets/curiosidade/tomada.png")}
                  style={{ width: 24, height: 24, marginBottom: 4 }}
                />
                <Text style={styles.pillTitle}>Desligue na tomada</Text>
                <Text style={styles.pillDesc}>
                  Stand-by pode ser 5–10% da conta de luz.
                </Text>
              </View>
            </View>
            <View style={[styles.pillRow, isSmall && { flexWrap: "wrap" }]}>
              <View style={[styles.pillBox, isSmall && styles.pillBoxSmall]}>
                <Image
                  source={require("../../assets/curiosidade/lixo.png")}
                  style={{ width: 24, height: 24, marginBottom: 4 }}
                />
                <Text style={styles.pillTitle}>Separe recicláveis</Text>
                <Text style={styles.pillDesc}>
                  Alumínio reciclado economiza ~95% de energia.
                </Text>
              </View>
              <View style={[styles.pillBox, isSmall && styles.pillBoxSmall]}>
                <Image
                  source={require("../../assets/curiosidade/carro.png")}
                  style={{ width: 24, height: 24, marginBottom: 4 }}
                />
                <Text style={styles.pillTitle}>1 dia sem carro</Text>
                <Text style={styles.pillDesc}>
                  Reduz até 2–4 kg CO₂ por trajeto urbano.
                </Text>
              </View>
            </View>
            <View style={styles.finalRow}>
              <TouchableOpacity
                style={styles.btnWhite}
                onPress={() => router.back()}
              >
                <Text style={styles.btnText2}>Voltar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.btnGreen}
                onPress={() => router.push("/calculadora")}
              >
                <Text style={styles.btnText}>Abrir Calculadora</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
        {mostrarDicas && (
          <>
            <DicasRapidas
              categoriaSelecionada={categoriaSelecionada}
              setCategoriaSelecionada={setCategoriaSelecionada}
            />
            <TouchableOpacity
              style={styles.btnWhite}
              onPress={() => setMostrarDicas(false)}
            >
              <Text style={styles.btnText2}>Voltar ao menu principal</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { padding: 12, flex: 1 },
  highlightBox: {
    backgroundColor: "#eaf8ef",
    borderRadius: 15,
    padding: 17,
    marginBottom: 12,
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
  },
  cardSmall: {
    padding: 8,
    marginBottom: 8,
  },
  title: { fontSize: 21, color: "#197a4a", marginBottom: 5 },
  titleSmall: { fontSize: 17 },
  desc: { fontSize: 15, color: "#222", marginBottom: 8 },
  descSmall: { fontSize: 13, marginBottom: 5 },
  btnRow: { flexDirection: "row", gap: 10, marginTop: 6 },
  btnGreen: {
    backgroundColor: "#22c55e",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginRight: 3,
  },
  btnWhite: {
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#dce9dc",
  },
  btnText: { color: "#fff", fontWeight: "bold", fontSize: 15 },
  btnText2: { color: "#197a4a", fontWeight: "bold", fontSize: 15 },
  indicadoresRow: { marginBottom: 12 },
  indicTitle: {
    fontWeight: "bold",
    fontSize: 15,
    marginBottom: 4,
    color: "#222",
  },
  indicDesc: { fontSize: 13, color: "#444", marginBottom: 2 },
  markerRow: { flexDirection: "row", alignItems: "center", marginBottom: 5 },
  marker: { width: 10, height: 10, borderRadius: 6, marginRight: 5 },
  markerLabel: { fontSize: 13, color: "#197a4a", marginRight: 5 },
  boxChart: {
    backgroundColor: "#fff",
    borderRadius: 14,
    marginBottom: 10,
    paddingVertical: 10,
    paddingHorizontal: 8,
    shadowColor: "#197a4a",
    shadowOpacity: 0.05,
    elevation: 1,
    width: "100%",
    alignSelf: "center",
  },
  chartTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 2,
    marginTop: 0,
  },
  chartDesc: {
    fontSize: 11,
    color: "#445",
    marginBottom: 1,
  },
  subSectionTitle: {
    fontWeight: "bold",
    fontSize: 15,
    marginBottom: 7,
    marginTop: 11,
    color: "#197a4a",
  },
  impactRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    gap: 5,
    width: "100%",
  },
  impactBox: {
    width: "32%",
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingVertical: 7,
    paddingHorizontal: 4,
    alignItems: "center",
    shadowColor: "#197a4a",
    shadowOpacity: 0.07,
    elevation: 1,
    minWidth: 90,
    marginVertical: 2,
  },
  imgImpact: {
    width: "90%",
    height: 44,
    resizeMode: "contain",
    marginVertical: 3,
  },
  percent: {
    fontWeight: "bold",
    fontSize: 17,
    color: "#ed2424",
    marginTop: 0,
    marginBottom: 0,
  },
  kg: {
    fontWeight: "bold",
    fontSize: 17,
    color: "#18d345",
    marginTop: 0,
    marginBottom: 0,
  },
  plus: {
    fontWeight: "bold",
    fontSize: 18,
    color: "#197a4a",
    marginTop: 7,
    marginBottom: 2,
  },
  caption: { fontSize: 12, color: "#444", textAlign: "center" },
  greyCaption: { fontSize: 12, color: "#444", marginBottom: 8 },
  sectionTitle: {
    fontWeight: "bold",
    fontSize: 15,
    marginBottom: 7,
    marginTop: 5,
    color: "#197a4a",
  },
  pillRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    gap: 7,
    width: "100%",
  },
  pillBox: {
    backgroundColor: "#fff",
    borderRadius: 15,
    paddingVertical: 13,
    paddingHorizontal: 10,
    width: "49%",
    alignItems: "center",
    marginBottom: 8,
    shadowColor: "#197a4a",
    shadowOpacity: 0.05,
    elevation: 2,
  },
  pillBoxSmall: {
    width: "100%",
    marginBottom: 9,
  },
  pillTitle: {
    fontWeight: "bold",
    fontSize: 14,
    color: "#0b7a4a",
    marginBottom: 4,
    textAlign: "center",
  },
  pillDesc: {
    color: "#444",
    fontSize: 12,
    textAlign: "center",
  },
  finalRow: { flexDirection: "row", justifyContent: "flex-end", gap: 10, marginTop:10 },
  imgChart: {
    width: "100%",
    height: 160,
    resizeMode: "contain",
    marginTop: 2,
    marginBottom: 2,
  },
});
