import { MaterialIcons } from '@expo/vector-icons'
import { useFonts } from 'expo-font'
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import {styles} from "./assets/CSS/app"

export default function App() 
{
  useFonts({
    "Feast":require("./assets/Feast.ttf")
  })
  const partido1 = require("./assets/partido1.jpg");
  const granada = require("./assets/granada.png");
  const deportivo = require("./assets/deportivo.png")

  const partido2 = require("./assets/partido2.jpg")
  const sevilla = require("./assets/sevilla.png");
  const betis = require("./assets/betis.png")

    const partido3 = require("./assets/partido3.jpg")
  const Valladolid = require("./assets/valladolid.png");
  const Getafe = require("./assets/getafe.png")
  return (
    <View style={styles.contenedorPrincipal}>
      <View style={styles.toolbar}>
        <View style={styles.toolbarMenu}>
          <Text><MaterialIcons name={"menu"} size={24} color={"#ffffff"}/></Text>
          <Text style={styles.titulo}>DEPORTES</Text>
          <Text><MaterialIcons name={"person"} size={24} color={"#ffffff"}/></Text>
        </View>
        <View style={styles.toolbarSubmenu}>
          <ScrollView horizontal={true}>
            <Text style={styles.botonRedondeado}>Fútbol</Text>
            <Text style={styles.botonRedondeado}>Baloncesto</Text>
            <Text style={styles.botonRedondeado}>Tenis</Text>
            <Text style={styles.botonRedondeado}>Fórmula 1</Text>
            <Text style={styles.botonRedondeado}>NBA</Text>
            <Text style={styles.botonRedondeado}>Otros deportes</Text>
          </ScrollView>
        </View>
      </View>
      <ScrollView>
        <View style={styles.ContenedorNoticias}>
          <View style={styles.Noticia}>
            <Image source={partido1} style={styles.imagenNoticias}/>
            <View style={styles.ContenedorTextoNoticia}>
              <View style={styles.Contenedor1TNoticias}>
                <Image source={granada} style={styles.imagenContenedorTNoticias}/>
                <Text style={styles.textoContenedorTNoticias}>Granada CF</Text>
              </View>
              <View style={styles.Contenedor2TNoticias}>
                <View style={styles.Puntuacion1}>
                  <Text style={styles.PuntuacionT}>2</Text>
                  <Text style={styles.LineaVertical}></Text>
                  <Text style={styles.PuntuacionT}>0</Text>
                </View>
                <View style={styles.Puntuacion2}>
                  <Text style={styles.PuntuacionT2}>FINALIZADO</Text>
                </View>
              </View>
              <View style={styles.Contenedor1TNoticias}>
                <Image source={deportivo} style={styles.imagenContenedorTNoticias}/>
                <Text style={styles.textoContenedorTNoticias}>Deportivo</Text>
              </View>
            </View>
            <Text style={styles.Titular}>El Granada vuelve a los puestos de ascenso</Text>
          </View>
        </View>

        <View style={styles.ContenedorNoticias}>
          <View style={styles.Noticia}>
            <Image source={partido2} style={styles.imagenNoticias}/>
            <View style={styles.ContenedorTextoNoticia}>
              <View style={styles.Contenedor1TNoticias}>
                <Image source={sevilla} style={styles.imagenContenedorTNoticias}/>
                <Text style={styles.textoContenedorTNoticias}>Sevilla</Text>
              </View>
              <View style={styles.Contenedor3TNoticias}>
                <View style={styles.Puntuacion1}>
                  <Text style={styles.PuntuacionT}>0</Text>
                  <Text style={styles.LineaVertical}></Text>
                  <Text style={styles.PuntuacionT}>0</Text>
                </View>
                <View style={styles.Puntuacion3}>
                  <Text style={styles.PuntuacionT2}>EN JUEGO</Text>
                </View>
              </View>
              <View style={styles.Contenedor1TNoticias}>
                <Image source={betis} style={styles.imagenContenedorTNoticias}/>
                <Text style={styles.textoContenedorTNoticias}>Betis</Text>
              </View>
            </View>
            <Text style={styles.Titular}>Sin goles en el derby sevillano</Text>
          </View>
        </View>

        <View style={styles.ContenedorNoticias}>
          <View style={styles.Noticia}>
            <Image source={partido3} style={styles.imagenNoticias}/>
            <View style={styles.ContenedorTextoNoticia}>
              <View style={styles.Contenedor1TNoticias}>
                <Image source={Valladolid} style={styles.imagenContenedorTNoticias}/>
                <Text style={styles.textoContenedorTNoticias}>Vallalodid</Text>
              </View>
              <View style={styles.Contenedor3TNoticias}>
                <View style={styles.Puntuacion1}>
                  <Text style={styles.PuntuacionT}>5</Text>
                  <Text style={styles.LineaVertical}></Text>
                  <Text style={styles.PuntuacionT}>4</Text>
                </View>
                <View style={styles.Puntuacion3}>
                  <Text style={styles.PuntuacionT2}>EN JUEGO</Text>
                </View>
              </View>
              <View style={styles.Contenedor1TNoticias}>
                <Image source={Getafe} style={styles.imagenContenedorTNoticias}/>
                <Text style={styles.textoContenedorTNoticias}>Getafe</Text>
              </View>
            </View>
            <Text style={styles.Titular}>Partidazo con muchos goles en Pucela</Text>
          </View>
        </View>
      </ScrollView>
    </View>
    
  )
}
