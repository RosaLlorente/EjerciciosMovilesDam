import { Alert, StyleSheet, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useLocalSearchParams, useRouter } from 'expo-router';
import { LugarCompleto } from '@/model/Lugar';
import { borrarLugar, cargarLugarCompleto } from '@/service/LugarService';
import { GlobalStyles } from '@/styles/GlobalStyles';
import { Button, IconButton, Text } from 'react-native-paper';
import { Image } from 'expo-image';
import { Stack } from 'expo-router';

export default function DetalleLugar() 
{
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();
    const [lugar,setLugar] = useState<LugarCompleto | undefined>(undefined);
    //console.log(id);

    useEffect(()=>
    {
        InicializarLugarCompleto(id);
    },[]);
    
    async function InicializarLugarCompleto(id:string):Promise<void>
    {
        try
        {
            let respuesta:LugarCompleto = await cargarLugarCompleto(id);
            setLugar(respuesta);
        }
        catch
        {
            Alert.alert("Error","No se ha podido cargar el lugar");
        }
    }

    function botonBorrarPulsado()
    {
        Alert.alert(
            'Se va a borrar el lugar.¿Desea continuar?',
            'El lugar eliminado no podra ser recuperado.',
            [
                {text: 'Cancelar', onPress: () => console.log('Se ha cancelado borrado'), style: 'cancel'},
                {text: 'Aceptar', onPress: () =>  botonAceptarBorrado()},
            ]
        )
    }

    async function botonAceptarBorrado() 
    {
        try 
        {
            await borrarLugar(id);

            Alert.alert("Éxito", "Lugar eliminado correctamente");

            router.back();
        }
        catch 
        {
            Alert.alert("Error", "No se ha podido eliminar el lugar");
        }
    }

    function botonEditarPulsado()
    {
        let lugarJson = JSON.stringify(lugar);
        router.push({
            pathname: "/lugares/Editorlugar",
            params: { lugarJson }
        });
    }

    return (
        <>
            <Stack.Screen options={{ title: lugar ? lugar.nombre : "" }} />

            <View style={GlobalStyles.contenedor}>
                {
                    (lugar != undefined) ?
                    (
                        <View >
                            <Image source={{uri:lugar.foto}} style={GlobalStyles.imagen} contentFit='cover'/>
                            <Text variant='bodyMedium'>{lugar.descripcion}</Text>
                            <Button mode='contained' onPress={() => router.back()}>Salir</Button>
                            <View  style={styles.iconos}>
                                <IconButton icon={"delete"} containerColor='#EF4444' size={32} iconColor='white' onPress={botonBorrarPulsado}/>
                                <IconButton icon={"edit"} containerColor='#10b981' size={32} iconColor='white' onPress={botonEditarPulsado}/>
                            </View >
                        </View >
                    ):
                    (<></>)
                }
            </View>
        </>
    )
}

const styles = StyleSheet.create({
    iconos:{
        flex:1,
        flexDirection:"row",
        justifyContent:"flex-end"
    }
})