import React, { useState } from "react";
import { View, Text, TextInput, TouchableHighlight, StyleSheet } from 'react-native';
import Slider from "@react-native-community/slider";

export default function Conteudo() {
  let texto = "O componente Slider permite que o usuário escolha um valor de um intervalo predefinido de valores, arrastando um botão ao longo de uma linha do controle deslizante";

  // Estados exatos conforme o Desafio 01
  const [corFundoCxTxt, setCorFundoCxTxt] = useState("white");
  const [nomeUsr, setNomeUsr] = useState("");
  const [corTexto, setCorTexto] = useState("black");
  const [corFundoConteudo, setCorFundoConteudo] = useState("yellow");

  function alteraCorFundo() {
    if (corFundoCxTxt === 'white') {
      setCorFundoCxTxt('orange');
    } else {
      setCorFundoCxTxt('white');
    }
  }

  function alteraNomeUsr(textoDigitado) {
    setNomeUsr(textoDigitado);
  }

  function deslizaSlider1(index) {
    // Gera cor randômica para o texto
    let cor = "#" + Math.floor(Math.random() * 16777215).toString(16);
    setCorTexto(cor);
  }

  function deslizaSlider2(index) {
    // Gera cor randômica para o fundo do conteúdo
    let cor = "#" + Math.floor(Math.random() * 16777215).toString(16);
    setCorFundoConteudo(cor);
  }

  return (
    // Fundo do View amarrado ao estado corFundoConteudo
    <View style={[estilos.conteudo, { backgroundColor: corFundoConteudo }]}>
      
      <Text style={[estilos.textoIntro, { color: corTexto }]}>{texto}</Text>

      <Text style={[estilos.label, { color: corTexto }]}>Digite seu nome:</Text>
      <TextInput
        style={[estilos.input, { backgroundColor: corFundoCxTxt }]}
        value={nomeUsr}
        onChangeText={alteraNomeUsr}
        onFocus={alteraCorFundo}
        onBlur={alteraCorFundo}
      />

      <Text style={[estilos.label, { color: corTexto }]}>Deslize o slider 1:</Text>
      <Slider
        style={estilos.slider}
        minimumValue={0}
        maximumValue={100}
        step={5}
        minimumTrackTintColor="red"
        thumbTintColor="teal"
        onValueChange={deslizaSlider1}
      />

      <Text style={[estilos.label, { color: corTexto }]}>Deslize o slider 2:</Text>
      <Slider
        style={estilos.slider}
        minimumValue={0}
        maximumValue={100}
        step={10}
        minimumTrackTintColor="red"
        thumbTintColor="teal"
        onValueChange={deslizaSlider2}
      />

      <TouchableHighlight 
        style={estilos.botaoCircular} 
        onPress={() => {}} 
        underlayColor="#5A0000"
      >
        <Text style={estilos.textoBotao}>CLIQUE AQUI</Text>
      </TouchableHighlight>

    </View>
  );
}

const estilos = StyleSheet.create({
  conteudo: {
    margin: 20,
    padding: 20,
    borderRadius: 20, // Bordas arredondadas da caixa amarela
  },
  textoIntro: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'justify',
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    marginTop: 10,
  },
  input: {
    height: 40,
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  botaoCircular: {
    backgroundColor: '#8B0000', // Fundo vermelho escuro
    width: 100,
    height: 100,
    borderRadius: 50, // Faz o botão ficar redondo
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 30,
  },
  textoBotao: {
    color: 'yellow',
    fontWeight: 'bold',
    textAlign: 'center',
  }
});