import { FlatList, StyleSheet, View } from 'react-native'
import { FAB, Text } from 'react-native-paper'
import { SafeAreaView,SafeAreaProvider } from 'react-native-safe-area-context'
import CuadroTextoRotulado from './components/CuadroTextoRotulado'
import { useEffect, useMemo, useState } from 'react'
import { Calificacion, Calificaciones, Curso, CURSOS } from './model/model';
import { CursoPicker } from './components/CursoPicker'
import VisorCalificacion from './components/VisorCalificacion'
import { calcularMedia } from './utils/CalificacionUtil'
import FormularioNuevaAsignatura from './components/FormularioNuevaAsignatura'

export default function App() 
{
  const [nombre,setNombre] = useState<string>("");
  const [apellidos,setApellidos] = useState<string>("");
  const [curso,setCurso] = useState<Curso>(CURSOS[0]);
  const [calificaciones,setCalificaciones] = useState<Calificaciones>(crearCalificacionesIniciales(CURSOS[0]));
  const [fbAbierto,setFbAbierto] = useState<boolean>(false);
  const [alertaVisible,setAlertaVisible] = useState<boolean>(false);

  const notaMedia = useMemo(() => calcularMedia(calificaciones),[calificaciones]);
  
  function crearCalificacionesIniciales(cursoSeleccionado: Curso): Calificaciones 
  {
    const lista: Calificaciones = [];

    for (const nombreAsignatura of cursoSeleccionado.asignaturas) 
    {
      lista.push({ Asignatura: nombreAsignatura, nota: 0 });
    }

    return lista;
  }

  useEffect(() => 
  {
    setCalificaciones(crearCalificacionesIniciales(curso));
  }, [curso]);

  function subirNota(Calificacion:Calificacion)
  {
    const NuevaLista = calificaciones.map((item) =>
      item.Asignatura === Calificacion.Asignatura ? { ...item, nota: item.nota + 1 } : item);
    setCalificaciones(NuevaLista);
  }

  function bajarNota(Calificacion:Calificacion)
  {
    const NuevaLista = calificaciones.map((item) =>
      item.Asignatura === Calificacion.Asignatura ? { ...item, nota: item.nota - 1 } : item);
    setCalificaciones(NuevaLista);
  }

  function borrarNota(Calificacion:Calificacion)
  {
    const NuevaLista = calificaciones.filter((item) => (item.Asignatura !== Calificacion.Asignatura));
    setCalificaciones(NuevaLista);
  }

  function AccionNuevaAsignatura()
  {
    setAlertaVisible(true);
  }

  function aceptarNuevaAsignatura(nombre: string) {
    const nombreLimpio = nombre.trim();

    if (!nombreLimpio) {
      return;
    }

    setCalificaciones([
      ...calificaciones,
      { Asignatura: nombreLimpio, nota: 0 }
    ]);

    setAlertaVisible(false);
  }

  function cancelarNuevaAsignatura() {
    setAlertaVisible(false);
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.contenedorPrincipal}>
          <View>
            <Text variant='titleLarge' style={styles.texto}>Mis notas</Text>
            <CuadroTextoRotulado rotulo='Nombre' value={nombre} placeholder='Ejemplo: Juan Diego' onChangeText={setNombre}/>
            <CuadroTextoRotulado rotulo='Apellidos' value={apellidos} placeholder='Ejemplo: Bolivar Ramos' onChangeText={setApellidos}/>
            <CursoPicker rotulo='Curso' curso={curso} onChangeCurso={setCurso}/>
            
            <FlatList data={calificaciones} keyExtractor={(item) => item.Asignatura} renderItem={({item}) => 
              <VisorCalificacion calificacion={item} onPressBajarNota={() => bajarNota(item)} onPressBorrarAsignatura={() => borrarNota(item)} onPressSubirNota={() => subirNota(item)}/>
            } />

            <Text variant='titleLarge' style={styles.texto}>{notaMedia}</Text>
            {
              alertaVisible &&
              (
                <FormularioNuevaAsignatura
                  visible={alertaVisible}
                  onPressAceptar={aceptarNuevaAsignatura}
                  onPressCancelar={cancelarNuevaAsignatura}
                />
              )
            }
            <FAB.Group
              open={fbAbierto}
              visible= {true}
              icon={fbAbierto ? "close" : "plus"}
              onStateChange={({ open }) => setFbAbierto(open)}
              actions={[
                {
                  icon: "plus",
                  label: "Nueva asignatura",
                  onPress: () => AccionNuevaAsignatura(),
                },
                {
                  icon: "delete",
                  label: "Borrar notas",
                  onPress: () => setCalificaciones(crearCalificacionesIniciales(curso)),
                },
              ]}
              backdropColor='rgba(0,0,0,0.8)'
            />
          </View>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  contenedorPrincipal:
  {
    flex:1,
    width:"100%",
    backgroundColor:"#F4F6F8",
    padding:20,
    gap:106
  },
  texto:
  {
    textAlign:"center",
    fontWeight:"bold"
  }
})