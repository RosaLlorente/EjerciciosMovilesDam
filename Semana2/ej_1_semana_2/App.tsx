import { Picker } from '@react-native-picker/picker';
import {StyleSheet, Image, View,TextInput,Text, Pressable, ScrollView, Platform, Alert } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import {MaterialIcons} from '@expo/vector-icons';

const image = require('./assets/register_now.png')

function Alerta(){
  Alert.alert
  (
    "FAB PULSADO",
    "",
    [
      {text:"Aceptar", onPress: () => console.log("Se ha aceptado")},
      {text:"Rechazar", onPress: () => console.log("Se ha cancelado")}
    ]
  )
}

export default function App() 
{
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        <Image source={image} style={styles.imagen}/>
        <ScrollView>
          <View style={styles.contenedorSecundario}>
            <View style={styles.contenedorFormulario}>
              <TextInput placeholder='Introduce tu nombre' maxLength={100} style={styles.cuadroTexto}/>
              <TextInput placeholder='Introduce tus apellidos' maxLength={100} style={styles.cuadroTexto}/>
              <TextInput placeholder='Introduce tu teléfono' maxLength={9} keyboardType='numeric' style={styles.cuadroTexto}/>
              <TextInput placeholder='Introduce tu correo eléctronico' keyboardType='email-address' style={styles.cuadroTexto}/>
              <TextInput placeholder='Introduce tu contraseña' maxLength={12} secureTextEntry={true} style={styles.cuadroTexto}/>
              <TextInput placeholder='Introduce tu nombre' multiline={true} numberOfLines={5} maxLength={100} style={[styles.cuadroTexto,styles.cuadroTexto]}/>
              <View>
                <Picker style={styles.colorGris}>
                  <Picker.Item label="--Nivel de estudios--" value="ne" />
                  <Picker.Item label="Secundaria" value="eso" />
                  <Picker.Item label="Bachillerato" value="bh" />
                  <Picker.Item label="Ciclo de FP" value="fp" />
                  <Picker.Item label="Universidad" value="uni" />
                  <Picker.Item label="Sin estudios" value="nada" />
                </Picker>
                <Text style={styles.colorGris}>
                  Pulsando el siguiente botón, el usuario se hace responsable de hacer uso correcto
                  del portal,sin subir contenidos que supongan un incumplimiento de las uso
                  de protección de datos ni de la propiedad intelectual.
                </Text>
                <BouncyCheckbox size= {16} fillColor='red' unFillColor='white' text='He leído y acepto los términos' textStyle={{textDecorationLine:'none'}}/>
                <Pressable onPress={() => console.log('Botón pulsado') } style={({pressed}) => pressed? styles.estiloBotonPulsado : styles.estiloBoton}>
                  <Text style= {styles.textoBoton}>Registrar</Text>
                </Pressable>
                <Text style={styles.colorGris}>
                  Al pulsar el botón sus datos personales serán proporcionados a nuestro proveedor de 
                  publicidad, que insertará anuncios de suinterés durante el uso de la aplicación. Para 
                  dejar de ver anuncios, debera adquirir la versión de pago de la app en la 
                  {
                    Platform.OS === "android" ? "Play Store" : "Apple Store"
                  }.
                </Text>

              </View>
            </View>
          </View>
        </ScrollView>
      </View>
      <Pressable onPress={Alerta} style={({pressed}) => pressed ? [styles.fab, { backgroundColor: 'orange' }]:[styles.fab, { backgroundColor: '#CC7000' }]}><MaterialIcons name="share"  style={styles.textoFab} /></Pressable>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  contenedorPrincipal:
  {
    flex:1,
    justifyContent:'center',
    alignItems: 'center'
  },
  imagen:
  {
    width: '100%',
    height:200,
      resizeMode: 'contain',
  },
  contenedorSecundario:
  {
    backgroundColor: '#E45151FF',
    width: '100%',
    padding:12
  },
  contenedorFormulario:
  {
    backgroundColor: 'white',
    padding: 20,
    gap: 12
  },
  cuadroTexto:
  {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderColor: '#E7E5E5FF',
    borderWidth: 1,
    borderRadius: 8
  },
  observaciones:
  {
    width:100
  },
  colorGris:
  {
    color: '#8C8C8C'
  },
  estiloBoton:
  {
    marginTop: 24,
    padding: 16,
    width: 150,
    backgroundColor: 'rgb(228, 214, 214)',
    borderRadius: 25
  },
  textoBoton:
  {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center'
  },
  estiloBotonPulsado:
  {
    marginTop: 24,
    paddingVertical: 16,
    width: 150,
    backgroundColor: '#C13B3B',
    borderRadius: 25
  },
  fab:
  {
    position: 'absolute',
    bottom: 40,
    right: 30,
    borderRadius: '50%',
    width: 56,
    height: 56
  },
  textoFab:
  {
    color:'white',
    fontSize: 24,
    margin: 'auto'
  }
})