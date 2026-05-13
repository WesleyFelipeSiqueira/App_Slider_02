import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function Cabecalho() {
  return (
    <View style={estilos.cabecalho}>
      <View style={estilos.iconeFundo}>
        <Image 
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/1005/1005141.png' }} 
          style={estilos.icone} 
        />
      </View>
      <Text style={estilos.titulo}>Componente Slider</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  cabecalho: {
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 10,
  },
  iconeFundo: {
    backgroundColor: '#FF8A80', // Fundo salmão/avermelhado do ícone
    padding: 15,
    borderRadius: 50,
    marginBottom: 10,
  },
  icone: {
    width: 40,
    height: 40,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#8B0000', // Vermelho escuro
  }
});