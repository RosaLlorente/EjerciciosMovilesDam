import { StyleSheet, Text, View } from 'react-native'
import {AntDesign,FontAwesome5,MaterialCommunityIcons} from '@expo/vector-icons';

export default function App() 
{
  return (
    <View style={styles.contenedorPrincipal}>
      <View style={styles.fila}>
        <AntDesign name="mail" size={32} color="blue" />
        <FontAwesome5 name="mailchimp" size={32} color="red" />
        <MaterialCommunityIcons name="card-account-mail-outline" size={32} color="green" />
      </View>
      <View style={styles.fila}>
        <Text style={styles.textoEmoji}>🧔🏻</Text>
        <Text style={styles.textoEmoji}>{"\U{1F4EC}"}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  contenedorPrincipal:
  {
    flex:1,
    justifyContent: "center",
    alignContent: "center"
  },
  fila:
  {
    flexDirection: "row",
    columnGap: 20
  },
  textoEmoji:
  {
    fontSize:32
  }
})