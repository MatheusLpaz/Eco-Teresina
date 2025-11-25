import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Modal } from 'react-native';


const dicas = [
  {
    id: 1,
    categoria: "Transporte",
    nome: "Carro (uso diário)",
    desc: "Troque parte das viagens por ônibus ou bicicleta.",
    economia: "480 kg CO₂/ano",
    icone: require('../assets/dicas/carro.png'),
    detalhe: "Deixar o carro em casa 2x por semana e ir de ônibus, bicicleta ou a pé reduz a sua pegada de carbono em 480 kg/ano, além de melhorar a saúde."
  },
  {
    id: 2,
    categoria: "Energia",
    nome: "Chuveiro elétrico longo",
    desc: "Reduza o tempo ou use ducha econômica.",
    economia: "180 kg CO₂/ano",
    icone: require('../assets/dicas/chuveiro.png'),
    detalhe: "Cada minuto a menos no banho economiza energia elétrica e pode diminuir a conta de luz. Prefira duchas com selo de eficiência, sempre que possível."
  },
  {
    id: 3,
    categoria: "Resíduos",
    nome: "Descarte de resíduos orgânicos",
    desc: "Aproveite compostagem doméstica ou comunitária.",
    economia: "90 kg CO₂/ano",
    icone: require('../assets/dicas/lixo.png'),
    detalhe: "Compostar resíduos orgânicos evita emissão de metano em lixões e contribui para um ciclo sustentável: mais adubo, menos lixo na cidade."
  },
  {
    id: 4,
    categoria: "Alimentação",
    nome: "Carnes vermelhas (frequente)",
    desc: "Substitua por frango, ovos ou refeições vegetarianas.",
    economia: "300 kg CO₂/ano",
    icone: require('../assets/dicas/prato.png'),
    detalhe: "Alternar refeições sem carne, uma ou duas vezes por semana, tem grande impacto ambiental e traz benefícios para saúde cardiovascular."
  },
  {
    id: 5,
    categoria: "Resíduos",
    nome: "Sacolas plásticas",
    desc: "Leve ecobags reutilizáveis nas compras.",
    economia: "25 kg CO₂/ano",
    icone: require('../assets/dicas/sacola.png'),
    detalhe: "Trocar sacolas plásticas por sacolas reutilizáveis evita descarte no ambiente e reduz a poluição de cursos d'água, solo e ar."
  }
];

const categorias = [
  { nome: "Todos", value: "todos" },
  { nome: "Energia", value: "Energia" },
  { nome: "Resíduos", value: "Resíduos" },
  { nome: "Alimentação", value: "Alimentação" },
  { nome: "Transporte", value: "Transporte" }
];

export function DicasRapidas({ categoriaSelecionada, setCategoriaSelecionada }) {
  const [dicaDetalhe, setDicaDetalhe] = useState(null); // estado para dica detalhada

  const dicasFiltradas = categoriaSelecionada === 'todos'
    ? dicas
    : dicas.filter(d => d.categoria === categoriaSelecionada);

  return (
    <View style={dicasStyles.root}>
      <Text style={dicasStyles.titulo}>Dicas rápidas para o seu dia</Text>
      <View style={dicasStyles.filtrosRow}>
        {categorias.map(cat => (
          <TouchableOpacity
            key={cat.value}
            style={[
              dicasStyles.filtroBtn,
              categoriaSelecionada === cat.value && dicasStyles.filtroBtnAtivo
            ]}
            onPress={() => setCategoriaSelecionada(cat.value)}
          >
            <Text style={[
              dicasStyles.filtroTexto,
              categoriaSelecionada === cat.value && dicasStyles.filtroTextoAtivo
            ]}>{cat.nome}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={dicasStyles.lista}>
        {dicasFiltradas.map(item => (
          <View key={item.id} style={dicasStyles.dicaCard}>
            <View style={dicasStyles.iconeBox}>
              <Image source={item.icone} style={dicasStyles.iconeImg} />
            </View>
            <View style={{flex:1}}>
              <Text style={dicasStyles.dicaTitulo}>{item.nome}</Text>
              <Text style={dicasStyles.dicaDesc}>{item.desc}</Text>
            </View>
            <View style={dicasStyles.economiaPill}>
              <Text style={dicasStyles.economiaTexto}>economia — {item.economia}</Text>
            </View>
            <TouchableOpacity style={dicasStyles.btnDetalhe} onPress={() => setDicaDetalhe(item)}>
              <Text style={dicasStyles.btnDetalheTexto}>Ver detalhe</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
      <Text style={dicasStyles.rodape}>As economias são estimativas aproximadas.</Text>
      {/* Modal de detalhe */}
      <Modal visible={!!dicaDetalhe} animationType="slide" transparent>
        <View style={dicasStyles.modalOverlay}>
          <View style={dicasStyles.modalBox}>
            {dicaDetalhe && (
              <>
                <Image source={dicaDetalhe.icone} style={dicasStyles.modalIcone} />
                <Text style={dicasStyles.modalTitulo}>{dicaDetalhe.nome}</Text>
                <Text style={dicasStyles.modalDesc}>{dicaDetalhe.detalhe}</Text>
                <TouchableOpacity style={dicasStyles.btnFechar} onPress={() => setDicaDetalhe(null)}>
                  <Text style={dicasStyles.btnFecharTexto}>Fechar</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const dicasStyles = StyleSheet.create({
  root: {marginTop:13, backgroundColor:'#f9fcf9', borderRadius:16, padding:14},
  titulo:{fontWeight:'bold',fontSize:17,marginBottom:9, color:'#197a4a'},
  filtrosRow:{flexDirection:'row',gap:8,marginBottom:13},
  filtroBtn:{backgroundColor:'#fff',paddingVertical:7,paddingHorizontal:14,borderRadius:10,borderWidth:1,borderColor:'#dce9dc'},
  filtroBtnAtivo:{backgroundColor:'#eaf8ef',borderColor:'#22c55e'},
  filtroTexto:{fontWeight:'bold',fontSize:15,color:'#197a4a'},
  filtroTextoAtivo:{color:'#22c55e'},
  lista: {marginTop:8,marginBottom:10},
  dicaCard: {backgroundColor:'#fff',flexDirection:'row',alignItems:'center',marginBottom:9,borderRadius:14,padding:10,shadowColor:'#197a4a',shadowOpacity:.05,elevation:1},
  iconeBox:{marginRight:9}, iconeImg:{width:28,height:28,resizeMode:'contain'},
  dicaTitulo:{fontWeight:'bold', fontSize:15, color:'#197a4a'},
  dicaDesc:{fontSize:13,color:'#222',marginBottom:5},
  economiaPill:{backgroundColor:'#eaf8ef', borderRadius:8, paddingHorizontal:7, paddingVertical:3, marginRight:8},
  economiaTexto:{fontWeight:'bold',fontSize:13,color:'#197a4a'},
  btnDetalhe:{marginLeft:7, backgroundColor:'#22c55e', borderRadius:8, paddingVertical:6, paddingHorizontal:13},
  btnDetalheTexto:{color:'#fff',fontWeight:'bold',fontSize:14},
  rodape:{color:'#6b8174',fontSize:12,marginTop:7, textAlign:'right'},
  modalOverlay:{flex:1, backgroundColor:'rgba(0,0,0,0.23)', justifyContent:'center', alignItems:'center'},
  modalBox:{backgroundColor:'#fff', borderRadius:18, padding:22, width:'85%', alignItems:'center'},
  modalIcone:{width:38, height:38, resizeMode:'contain', marginBottom:11},
  modalTitulo:{fontWeight:'bold', fontSize:17, color:'#197a4a', marginBottom:7, textAlign:'center'},
  modalDesc:{fontSize:15, color:'#222', marginBottom:15, textAlign:'center'},
  btnFechar:{backgroundColor:'#22c55e', borderRadius:8, paddingVertical:8, paddingHorizontal:20},
  btnFecharTexto:{color:'#fff',fontWeight:'bold',fontSize:15}
});



