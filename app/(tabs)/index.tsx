import { useEffect, useState } from "react";
import { Alert, Dimensions, Pressable, StyleSheet, Text } from "react-native";
import { View } from "react-native";


type Jogador = 'x' | 'o' | null;
type Tabuleiro = Jogador[];

const windowDimensions = Dimensions.get('window');
const screenDimensions = Dimensions.get('screen');
const tamanhoTela = windowDimensions.width - 40;
//um terço da tela é o quadrado
const tamanhoQuadrado = tamanhoTela / 3;

export default function JogoDaVelha() {
  const [tabuleiro, setTabuleiro] = useState<Jogador[]>(Array(9).fill(null));
  const [vezDoJogador, setVezDoJogador] = useState<'x' | 'o'>('x');
  const [dimensions, setDimensions] = useState({
    window: windowDimensions,
    screen: screenDimensions,
  });

  useEffect(() => {
    const subscription = Dimensions.addEventListener(
      'change',
      ({ window, screen }) => {
        setDimensions({ window, screen });
      },
    );
    return () => subscription?.remove();
  }, []); //adiciona o [] pois sem isso o react recria o ouvinte da tela toda vez ao clicar no quadrado(desempenho)

  const jogada = (index: number) => {
    if (tabuleiro[index] !== null) { //casa já preenchida
      return;
    } else {
      const tabuleiroAtualizado = [...tabuleiro];
      tabuleiroAtualizado[index] = vezDoJogador;
      setTabuleiro(tabuleiroAtualizado);
      setVezDoJogador(vezDoJogador === 'x' ? 'o' : 'x');
    }
  }



  return (
    <View style={styles.container}>
      <Text> Jogo da velha:</Text>

      <View style={styles.tabuleiro}>
        {tabuleiro.map((quadrado, index) =>
          <Pressable
            key={index}
            onPress={() => jogada(index)}
            style={styles.quadrado}
          >
            <Text>
              {quadrado}
            </Text>

          </Pressable>
        )}

      </View>


    </View>
  );


}

const styles = StyleSheet.create({



  container:{
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },

  tabuleiro: {
    width: tamanhoTela,
    height: tamanhoTela,
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    margin:60
  },

  quadrado: {
    width: tamanhoQuadrado,
    height: tamanhoQuadrado,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#131313',
  },


});