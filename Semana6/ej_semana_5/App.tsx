import { useState } from 'react'
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import CuadroTexto from './components/CuadroTexto';
import Boton from './components/Boton';
import Resultado from './components/Resultado';

export default function App() 
{
  const [peso,setPeso] = useState<string>("");
  const [altura,setAltura] = useState<string>("");
  const [imc,setImc] = useState<number>(-1);

  function calcularImc() : number
  {
    let pesoNumerico = Number(peso);
    let alturaNumerica = Number(altura);
    const pesoValido = peso.trim() !== "" && Number.isFinite(pesoNumerico) && pesoNumerico > 0 && /^\d+(\.\d{1,2})?$/.test(peso);
    const alturaValida = altura.trim() !== "" && Number.isFinite(alturaNumerica) && alturaNumerica > 0 && /^\d+(\.\d{1,2})?$/.test(altura);

    if(!pesoValido || !alturaValida)
    {
      Alert.alert
      (
        'Datos invalidos',
        !pesoValido && !alturaValida ? 'Ningun valor es valido.Introduce un número positivo con un máximo de 2 decimales.':
        !pesoValido ? 'El peso es inválido. Introduce un número positivo con un máximo de 2 decimales.' : 'La altura es inválida. Introduce un número positivo con un máximo de 2 decimales.',
      )
      return -1;
    }

    let resultado = pesoNumerico / alturaNumerica;
    setImc(resultado);
    return resultado;
  }

  return (
    <ScrollView>
      <View style={styles.contenedorPrincipal}>
        <Text style={styles.titulo}>CALCULADORA IMC</Text>
        <CuadroTexto icono='scale-bathroom' placeholder='Introduce tu peso en kilos' value={peso} onChangeText={setPeso}/>
        <CuadroTexto icono='human-male-height' placeholder='Introduce tu altura en metros' value={altura} onChangeText={setAltura}/>
        <Boton texo='Calcular IMC' onPress={calcularImc}/>
        {
          (imc != -1) &&
          (
              <Modal animationType={"slide"} transparent={true} visible={true}>
                <Pressable style={{flex:1}} onPress={()=>setImc(-1)}/>
                <View style={styles.pestaña}>
                  <Resultado imc={imc}/>
                </View>
              </Modal>
          )
        }
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  contenedorPrincipal:
  {
    flex:1,
    flexDirection:"column",
    alignItems: "center",
    padding:20,
    gap:16,
    backgroundColor:"#F0F4F8"
  },
  titulo:
  {
    fontSize:28,
    fontWeight:"bold",
    color:"#1F2937",
    marginTop:32,
    marginBottom:16
  },
  overlay:
  {
    position:"absolute",
    width:"100%",
    height:"100%",
    backgroundColor:"rgba(0,0,0,0.4)",
    zIndex:80
  },
  pestaña:
  {
    position:"absolute",
    bottom:0,
    width:"100%",
    height:"70%",
    backgroundColor:"white" ,
    borderTopLeftRadius:24,
    borderTopRightRadius:24,
    padding:10
  }
})