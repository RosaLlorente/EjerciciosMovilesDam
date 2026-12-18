import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ConsultadorNombre from './components/ConsultadorNombre';
import { Paises } from './model/Pais';
import { useState } from 'react';
import { obtenerProbabilidades } from './service/NombresService';
import VisorPais from './components/VisorPais';
import { ActivityIndicator, Text } from 'react-native-paper';
//https://api.nationalize.io/?name=juan
export default function App() 
{
    const [paises, setPaises] = useState<Paises["country"]>([]);
    const [cargando,setCargando] = useState<boolean>(false);
    async function accionConsultarNombre(nombre: string) 
    {
        try 
        {
            setCargando(true);
            const resultado = await obtenerProbabilidades(nombre);

            setPaises(resultado.country);
        } 
        catch (error) 
        {
            console.error("Error al consultar:", error);
        }
        finally
        {
            setCargando(false);
        }
    }
    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.contenedorPrincipal}>
                <ConsultadorNombre onConsultar={accionConsultarNombre} bloqueado={cargando}/>
            </View>
            {
                !cargando ?
                (
                    <FlatList ListEmptyComponent={<View style={styles.ListEmptyComponent}><Text  variant='bodySmall'>No se encontraron resultados</Text></View>} data={paises} keyExtractor={(item) => item.country_id} renderItem={({item}) => <VisorPais Pais={item}/>}/>
                ) :
                (
                    <ActivityIndicator size={'large'}/>
                )
            }
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: 
    {
        flex: 1,
        backgroundColor: "#F3F4F6"
    },
    contenedorPrincipal: 
    {
        flex: 1,
        width: "100%",
        backgroundColor: "#F3F4F6"
    },
    ListEmptyComponent:
    {
        width:"100%",
        flex:1,
        justifyContent:"center",
        alignItems:"center"
    }
});
