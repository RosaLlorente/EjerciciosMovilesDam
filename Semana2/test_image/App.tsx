import {StyleSheet, View, Image } from 'react-native'
const foto = require('./assets/partido1.jpg')
const dimensiones = Image.resolveAssetSource(foto)
const relacionAspecto =  dimensiones?.width && dimensiones?.height ? dimensiones.width / dimensiones.height : 1;
  

export default function App() 
{
  return (
      <View style={styles.contenedorPrincipal}>
        <Image 
        source={require('./assets/partido1.jpg')} 
        style={styles.foto1}
        resizeMode='contain'/>

        <Image
        source={{uri:"https://i.blogs.es/2b578e/patio/450_1000.jpg"}}
        style={styles.foto2}/>
      </View>
  )
}

const styles = StyleSheet.create({
  contenedorPrincipal:
  {
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    gap:20
  },
  foto1:
  {
    borderWidth:1,
    width:100,
    aspectRatio:relacionAspecto
  },
  foto2:
  {
    height:300,
    aspectRatio:1.33126935,
    borderWidth:1,
  }
})
