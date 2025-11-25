import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
  Dimensions,
  Modal,
  Pressable,
} from "react-native";

const deviceWidth = Dimensions.get("window").width;

const tiposResiduo = [
  "Resíduo doméstico",
  "Resíduo reciclável",
  "Resíduo eletrônico",
  "Entulho / Construção",
  "Vegetação",
  "Resíduo perigoso",
  "Saúde/Hospitalar",
  "Volumosos",
  "Orgânicos",
  "Borra de esgoto",
  "Animal",
  "Outros",
];

const protocolosExemplo = [
  {
    cod: "DEN-2025-00128",
    local: "Parque Potycabana",
    status: "Recebido",
    datahora: "Hoje, 14:30",
  },
  {
    cod: "DEN-2025-00112",
    local: "Dirceu I",
    status: "Em análise",
    datahora: "Ontem, 10:12",
  },
  {
    cod: "DEN-2025-00088",
    local: "Ilhotas",
    status: "Concluída",
    datahora: "02 Set, 16:45",
  },
];

export default function DenunciaScreen() {
  const [descricao, setDescricao] = useState("");
  const [tipoResiduo, setTipoResiduo] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [filtro, setFiltro] = useState("Todas");
  const [dataHora, setDataHora] = useState("Hoje, 14:30"); // editável

  function enviarDenuncia() {
    // Lógica de envio...
  }

  return (
    <ScrollView
      style={styles.background}
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.headerBox}>
        <Text style={styles.pageHeader}>Denúncia de Descarte Irregular</Text>
        <Text style={styles.headerDesc}>
          Informe sua denúncia, localização e detalhes para apoiar o controle ambiental.
        </Text>
        <View style={styles.btnRow}>
          <TouchableOpacity style={styles.btnPrimary}>
            <Text style={styles.btnPrimaryText}>Nova Denúncia</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnSecondary}>
            <Text style={styles.btnSecondaryText}>Minhas Denúncias</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Permissão de localização + imagem estática */}
      <View style={styles.panelSection}>
        <Text style={styles.sectionHeader}>Permissão de localização</Text>
        <Text style={styles.sectionDesc}>
          Posicione o marcador sobre o local aproximado do descarte.
        </Text>
        <View style={styles.mapArea}>
          <Image
            source={require("../../assets/mapa/mapa.png")}
            style={styles.mapImg}
          />
          <View style={styles.markerPin}></View>
        </View>
        <View style={styles.btnRow}>
          <TouchableOpacity style={styles.btnSecondary}>
            <Text style={styles.btnSecondaryText}>Usar minha localização</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Formulário de denúncia */}
      <View style={styles.panelSection}>
        <Text style={styles.sectionHeader}>Detalhes da Denúncia</Text>
        <TextInput
          style={styles.input}
          value={descricao}
          onChangeText={setDescricao}
          placeholder="Descreva o ocorrido (quantidade, riscos, etc.)"
          multiline
        />

        <View style={styles.rowFields}>
          {/* Modal select de tipo de resíduo */}
          <TouchableOpacity
            style={styles.selectBox}
            onPress={() => setModalVisible(true)}
          >
            <Text style={styles.selectText}>
              {tipoResiduo || "Tipo de resíduo"}
            </Text>
          </TouchableOpacity>
          {/* Campo para editar hora */}
          <View style={{ flex: 1 }}>
            <TextInput
              style={styles.inputShort}
              value={dataHora}
              onChangeText={setDataHora}
              placeholder="Data e hora"
            />
          </View>
        </View>

        <View style={styles.btnRow}>
          <TouchableOpacity style={styles.btnSecondary}>
            <Text style={styles.btnSecondaryText}>Limpar</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnPrimary} onPress={enviarDenuncia}>
            <Text style={styles.btnPrimaryText}>Enviar</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Modal para selecionar tipo de resíduo */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <ScrollView style={{ maxHeight: 300 }}>
              <Text style={styles.modalTitle}>Selecione o tipo de resíduo</Text>
              {tiposResiduo.map((opt) => (
                <Pressable
                  key={opt}
                  style={styles.modalOption}
                  onPress={() => {
                    setTipoResiduo(opt);
                    setModalVisible(false);
                  }}
                >
                  <Text style={styles.modalOptionText}>{opt}</Text>
                </Pressable>
              ))}
            </ScrollView>
            <Pressable
              style={styles.modalCancel}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.modalCancelText}>Cancelar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Protocolo e andamento */}
      <View style={styles.panelSection}>
        <Text style={styles.sectionHeader}>Acompanhamento</Text>
        <View style={styles.statusStack}>
          <View style={styles.statusItem}>
            <Text style={styles.statusCode}>#DEN-2025-00128</Text>
            <Text style={styles.statusInfo}>Parque Potycabana · Recebido</Text>
          </View>
          <View style={styles.statusItem}>
            <Text style={styles.statusCode}>#DEN-2025-00112</Text>
            <Text style={styles.statusInfo}>Dirceu I · Em análise</Text>
          </View>
        </View>
      </View>

      {/* Filtros Minhas Denúncias */}
      <View style={styles.filterRow}>
        {["Todas", "Recebido", "Em análise", "Concluída"].map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterBtn, filtro === f && styles.filterBtnActive]}
            onPress={() => setFiltro(f)}
          >
            <Text
              style={
                filtro === f ? styles.filterBtnActiveText : styles.filterBtnText
              }
            >
              {f}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Lista Minhas Denúncias */}
      <View style={styles.tableBox}>
        <View style={styles.tableHeaderRow}>
          <Text style={styles.tableHeader}>Protocolo</Text>
          <Text style={styles.tableHeader}>Local</Text>
          <Text style={styles.tableHeader}>Status</Text>
          <Text style={styles.tableHeader}>Data/Hora</Text>
        </View>
        {protocolosExemplo
          .filter((p) => filtro === "Todas" || p.status === filtro)
          .map((p, i) => (
            <View style={styles.tableRow} key={i}>
              <Text style={styles.tableCol}>{p.cod}</Text>
              <Text style={styles.tableCol}>{p.local}</Text>
              <Text
                style={[
                  styles.tableCol,
                  p.status === "Recebido"
                    ? styles.statusGreen
                    : p.status === "Em análise"
                    ? styles.statusBlue
                    : styles.statusGray,
                ]}
              >
                {p.status}
              </Text>
              <Text style={styles.tableCol}>{p.datahora}</Text>
            </View>
          ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.16)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    minWidth: "70%",
    maxWidth: 420,
    width: "90%",
    alignItems: "center",
    shadowColor: "#197a4a",
    shadowOpacity: 0.08,
    elevation: 4,
  },
  modalTitle: {
    fontWeight: "bold",
    fontSize: 18,
    color: "#299467",
    marginBottom: 13,
    textAlign: "center"
  },
  modalOption: {
    width: "100%",
    paddingVertical: 10,
    alignItems: "center",
    borderBottomColor: "#e4efe7",
    borderBottomWidth: 1,
  },
  modalOptionText: { fontSize: 16, color: "#299467" },
  modalCancel: { marginTop: 10, alignItems: "center" },
  modalCancelText: { color: "#a33", fontSize: 15, fontWeight: "bold" },

  background: { backgroundColor: "#F7FAF7" },
  scrollContent: { padding: 16, alignItems: "center" },
  headerBox: {
    width: "100%",
    maxWidth: 510,
    backgroundColor: "#e5f5ea",
    borderRadius: 16,
    marginBottom: 20,
    padding: 18,
    shadowColor: "#197a4a",
    shadowOpacity: 0.03,
    elevation: 1,
  },
  pageHeader: { fontSize: 21, fontWeight: "bold", color: "#197a4a" },
  headerDesc: { fontSize: 15, color: "#426d51", marginTop: 7 },
  btnRow: { flexDirection: "row", gap: 11, marginTop: 10, flexWrap: "wrap" },
  btnPrimary: {
    backgroundColor: "#24b874",
    borderRadius: 8,
    paddingVertical: 9,
    paddingHorizontal: 22,
    shadowOpacity: 0.09,
    elevation: 2,
  },
  btnPrimaryText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  btnSecondary: {
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingVertical: 9,
    paddingHorizontal: 22,
    borderWidth: 1,
    borderColor: "#dbe9db",
  },
  btnSecondaryText: { color: "#24b874", fontWeight: "bold", fontSize: 16 },
  panelSection: {
    backgroundColor: "#f9fcf9",
    width: "100%",
    maxWidth: 510,
    borderRadius: 15,
    padding: 16,
    marginBottom: 19,
    shadowColor: "#197a4a",
    shadowOpacity: 0.02,
    elevation: 1,
  },
  sectionHeader: {
    fontWeight: "bold",
    fontSize: 17,
    color: "#197a4a",
    marginBottom: 8,
  },
  sectionDesc: { fontSize: 13, color: "#62816b", marginBottom: 8 },
  mapArea: {
    backgroundColor: "#e6f2ea",
    borderRadius: 12,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 8,
    height: deviceWidth < 520 ? 155 : 188,
    overflow: "hidden",
  },
  mapImg: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
    borderRadius: 12,
  },
  markerPin: {
    position: "absolute",
    top: "50%",
    left: "50%",
    marginLeft: -16,
    marginTop: -30,
    width: 34,
    height: 34,
    backgroundColor: "#5dc96d",
    opacity: 0.7,
    borderRadius: 17,
    borderWidth: 4,
    borderColor: "#fff",
  },
  input: {
    width: "100%",
    backgroundColor: "#eaf6ee",
    minHeight: 60,
    borderRadius: 8,
    fontSize: 15,
    padding: 8,
    marginVertical: 5,
    color: "#333",
  },
  rowFields: { flexDirection: "row", gap: 13, marginBottom: 10, width: "100%" },
  selectBox: {
    backgroundColor: "#eaf6ee",
    borderRadius: 8,
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    marginRight: 5,
    minWidth: 110,
  },
  selectText: { color: "#33906c", fontSize: 15 },
  inputShort: {
    backgroundColor: "#eaf6ee",
    borderRadius: 8,
    fontSize: 15,
    padding: 10,
    color: "#333",
    flex: 1,
    minWidth: 80,
  },
  statusStack: { marginTop: 6 },
  statusItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#e8f3ec",
    borderRadius: 8,
    paddingVertical: 7,
    paddingHorizontal: 13,
    marginVertical: 6,
  },
  statusCode: { color: "#16844d", fontWeight: "bold", fontSize: 15 },
  statusInfo: { color: "#4a7561", fontSize: 14 },
  filterRow: {
    flexDirection: "row",
    gap: 7,
    marginVertical: 13,
    width: "100%",
    maxWidth: 510,
    justifyContent: "center",
    flexWrap: "wrap",
  },
  filterBtn: {
    backgroundColor: "#eaf6ee",
    borderRadius: 7,
    paddingVertical: 7,
    paddingHorizontal: 15,
    marginBottom: 5,
  },
  filterBtnActive: { backgroundColor: "#24b874" },
  filterBtnText: { color: "#24b874", fontWeight: "bold", fontSize: 14 },
  filterBtnActiveText: { color: "#fff", fontWeight: "bold", fontSize: 14 },
  tableBox: {
    backgroundColor: "#f9fcf9",
    borderRadius: 13,
    width: "100%",
    maxWidth: 510,
    marginBottom: 20,
    shadowOpacity: 0.02,
    elevation: 1,
  },
  tableHeaderRow: {
    flexDirection: "row",
    paddingVertical: 7,
    paddingHorizontal: 7,
    borderBottomWidth: 1,
    borderBottomColor: "#eaf6ee",
    justifyContent: "space-between",
  },
  tableHeader: {
    fontWeight: "bold",
    color: "#299467",
    fontSize: 15,
    width: "25%",
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 7,
    paddingHorizontal: 7,
    justifyContent: "space-between",
  },
  tableCol: { fontSize: 14, color: "#333", width: "25%" },
  statusGreen: { color: "#24b874", fontWeight: "bold" },
  statusBlue: { color: "#3b90c6", fontWeight: "bold" },
  statusGray: { color: "#888", fontWeight: "bold" },
});
