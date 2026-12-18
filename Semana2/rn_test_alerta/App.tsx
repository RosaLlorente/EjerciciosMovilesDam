import { Alert, StyleSheet, Vibration, View } from 'react-native'
import { Button } from 'react-native-paper'

export default function App() 
{
  function mostrarAlerta()
  {
    Alert.alert(
      "Ventana de alerta",
      "¿Desea emitir una vibración?",
      [
        {text:"Si, emitir vibración",onPress:() => Vibration.vibrate(100)},
        {text:"No, cancelar",style:"cancel"}
      ]
    )
  }
  return (
    <View style={styles.contenedorPrincipal}>
      <Button mode='contained' onPress={mostrarAlerta}>Mostrar Alerta</Button>
    </View>
  )
}

const styles = StyleSheet.create({
  contenedorPrincipal:
  {
    flex:1,
    justifyContent: "center",
    alignContent: "center"
  }
})