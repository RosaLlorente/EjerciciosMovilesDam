import { StyleSheet, Text, useColorScheme, View, ScrollView } from 'react-native';
import { TemaClaro } from './assets/CSS/themes/TemaClaro';
import { TemaOscuro } from './assets/CSS/themes/TemaOscuro';
import Cabecera from './components/Cabecera';
import Titulo from './components/Titulo';
import GaleriaFotos from './components/GaleriaFotos';
import GaleriaRutas from './components/GaleriaRutas';
import GaleriaAlojamiento from './components/GaleriaAlojamiento';

export default function App() 
{
  const ColorSchemeName = useColorScheme();
  const TemaActivo = ColorSchemeName === "light"? TemaClaro : TemaOscuro;
  console.log(ColorSchemeName);
  const LISTA_ACTIVIDADES = [require("./assets/actividad1.jpg"),require("./assets/actividad2.jpg"),require("./assets/actividad3.jpg"),require("./assets/actividad4.jpg"),require("./assets/actividad5.jpg")];
  const RUTAS = {"Albaicin" : require("./assets/mejores1.jpg"),"Sacromonte" : require("./assets/mejores2.jpg"),"El Centro" : require("./assets/mejores3.jpg")}
  const LISTA_ALOJAMIENTOS = [require("./assets/alojamiento1.jpg"),require("./assets/alojamiento2.jpg"),require("./assets/alojamiento3.jpg"),require("./assets/alojamiento4.jpg")];
  return (
    <ScrollView>
      <View style={{backgroundColor:TemaActivo.colorFondo}}>
        <Cabecera tema={ColorSchemeName!}/>
        <View style={styles.contenedorSecundario}>
          <Titulo texto='Qué hacer en granada' color={TemaActivo.colorTitulo}/>
          <GaleriaFotos fotos={LISTA_ACTIVIDADES}/>
          <Titulo texto='Las mejores rutas' color={TemaActivo.colorTitulo}/>
          <GaleriaRutas fotos={RUTAS} color={TemaActivo.colorTexto} />
          <Titulo texto='Los mejores alojamientos' color={TemaActivo.colorTitulo}/>
          <GaleriaAlojamiento fotos={LISTA_ALOJAMIENTOS}/>
        </View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  contenedorPrincipal:{
    flex:1,
    width:"100%",
    top:40
  },
  contenedorSecundario:{
    width:"100%",
    padding:15
  }
})
