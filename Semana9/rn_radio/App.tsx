import { StyleSheet, View } from 'react-native'
import { MD3Theme, PaperProvider } from 'react-native-paper'
import { temaClaro } from './themes/TemaClaro';
import AppRadio from './components/AppRadio';
import { useState } from 'react';

export default function App() 
{
  const [tema, setTema] = useState<MD3Theme>(temaClaro);

  return (
    <PaperProvider theme={temaClaro}>
      <View style={styles.contenedor}>
        <AppRadio  tema={tema} setTema={setTema} />
      </View>
    </PaperProvider>
  )
}

const styles = StyleSheet.create({
  contenedor: {
      flex: 1,
      top:20
  }
})