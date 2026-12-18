import { Alert, FlatList, View,StyleSheet } from 'react-native'
import { GlobalStyles } from '@/styles/GlobalStyles'
import { IconButton, Text } from 'react-native-paper';
import { useEffect, useState } from 'react';
import { Lugares } from '@/model/Lugar';
import { cargarLugares } from '@/service/LugarService';
import TarjetaLugar from '@/components/componentsPropios/TarjetaLugar';
import { Link, useRouter } from 'expo-router';
import axios from 'axios';

export default function index() 
{
    const [listaLugares,setListaLugares] = useState<Lugares>([]);
    const router = useRouter();

    useEffect(() =>
    {
        inicializarListaLugares();
    },[])
    async function inicializarListaLugares() 
    {
        try 
        {
            const lugaresCargados = await cargarLugares();
            setListaLugares(lugaresCargados);
        } 
        catch(error)
        {
            console.log("ERROR AL CARGAR:", error);

    if (axios.isAxiosError(error)) {
        console.log("URL:", error.config?.url);
        console.log("RESPUESTA:", error.response?.data);
        console.log("ESTADO:", error.response?.status);
    }
            Alert.alert(
                'Error',
                'No se han podido cargar los lugares'
            );
        } 
        finally 
        {
            console.log('Carga finalizada');
        }
    }

    return (
        <View style={GlobalStyles.contenedor}>
            <FlatList data={listaLugares} keyExtractor={(item)=> item.id.toString()} renderItem={({item}) => <Link style={styles.link} href={{pathname: "/DetalleLugar/[id]",params: { id: item.id.toString() }}}><TarjetaLugar lugar={item} /></Link>}/>
            <IconButton icon={"plus"} iconColor='white' containerColor='#2196F3' size={32} onPress={() => router.push("/lugares/Editorlugar")} style={styles.IconButton}/>
        </View>
    )
}

const styles = StyleSheet.create({
    IconButton:{
        position:"absolute",
        backgroundColor:"#2196F3",
        marginBottom:20,
        marginRight:20
    },
    link:
    {
        marginBottom:12
    }
})