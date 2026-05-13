import React from "react";
import { View, Text, StyleSheet } from 'react-native';

export default function Rodape() {
  let autor = "Wesley";
  let data = "12/05/2026"; 

  return (
    <View style={estilos.area_rodape}>
      <Text style={estilos.texto_rodape}>{autor}</Text>
      <Text style={estilos.texto_rodape}>{data}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  area_rodape: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 40,
    paddingVertical: 20,
    marginTop: 'auto', // Joga o rodapé lá pra baixo
  },
  texto_rodape: {
    fontSize: 16,
    color: '#333',
  }
});