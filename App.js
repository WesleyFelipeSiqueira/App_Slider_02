import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet } from 'react-native';
import Cabecalho from './Cabecalho';
import Conteudo from './Conteudo';
import Rodape from './Rodape';

export default function App() {
  return (
    <SafeAreaView style={estilos.container}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <Cabecalho />
        <Conteudo />
        <Rodape />
      </ScrollView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#87CEEB', // Fundo azul claro padrão da tela
  }
});