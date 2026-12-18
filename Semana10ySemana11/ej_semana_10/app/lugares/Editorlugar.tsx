import { LugarCompleto } from '@/model/Lugar';
import { actualizarLugar, crearLugar } from '@/service/LugarService';
import { GlobalStyles } from '@/styles/GlobalStyles';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react'
import { Alert, ScrollView, StyleSheet, View } from 'react-native'
import { Text, TextInput,Button } from 'react-native-paper';

export default function Editorlugar() 
{
    const router = useRouter();
    const [nombre,setNombre] = useState<string>("");
    const [pais,setPais] = useState<string>("");
    const [ciudad,setCiudad] = useState<string>("");
    const [urlFoto,setUrlFoto] = useState<string>("");
    const [descripcion,setDescripcion] = useState<string>("");
    const [lugarEditado,setLugarEditado] = useState<LugarCompleto | undefined>(undefined)
    const { lugarJson } = useLocalSearchParams<{ lugarJson?: string }>();
    const id = lugarJson ? JSON.parse(lugarJson).id : undefined;

    useEffect(() => 
    {
        console.log(lugarEditado)
    }, []);

    useEffect(() => 
    {
        if (lugarJson) 
        {
            const lugar: LugarCompleto = JSON.parse(lugarJson);

            setNombre(lugar.nombre);
            setPais(lugar.pais);
            setCiudad(lugar.ciudad);
            setUrlFoto(lugar.foto);
            setDescripcion(lugar.descripcion);
        }
    }, [lugarJson]);
    
    useEffect(() => 
    {
        inicializarLugarEditado();
    }, [lugarJson]);

    async function botonAceptarPulsado() 
    {
        try {
            if (lugarEditado !== undefined) 
            {
                let actualizado = await editarLugar();
                setLugarEditado(actualizado);
                Alert.alert("Éxito", "Lugar editado correctamente");
            } 
            else 
            {
                await crearLugar(nombre, pais, ciudad, urlFoto, descripcion);
                Alert.alert("Éxito", "Lugar creado correctamente");
            }

            setNombre("");
            setPais("");
            setCiudad("");
            setUrlFoto("");
            setDescripcion("");

            router.push('/lugares/index');
        }
        catch 
        {
            Alert.alert("Error", "No se ha podido guardar el lugar");
        }
    }

    async function editarLugar(): Promise<LugarCompleto> 
    {
        try 
        {
            let resultado = await actualizarLugar( id, nombre, pais, ciudad, urlFoto, descripcion );
            return resultado;
        }
        catch 
        {
            Alert.alert("Error", "No se ha podido editar el lugar");
            throw new Error("Error al editar el lugar");
        }
    }

    function inicializarLugarEditado() 
    {
        if (!lugarJson) 
        {
            return;
        }

        const lugar: LugarCompleto = JSON.parse(lugarJson);

        setLugarEditado(lugar);
        setNombre(lugar.nombre);
        setPais(lugar.pais);
        setCiudad(lugar.ciudad);
        setUrlFoto(lugar.foto);
        setDescripcion(lugar.descripcion);
    }


    return (
        <ScrollView>
            <View style={GlobalStyles.contenedor}>
                <Text variant='titleLarge' style={GlobalStyles.titulo}> {lugarEditado === undefined ? 'Nuevo Lugar' : 'Editar Lugar'} </Text>
                {
                    urlFoto ?  
                    <Image source={{uri: urlFoto}} style={GlobalStyles.imagen}/>: 
                    <Image source={require("../../assets/images/sin_imagen.png")} style={GlobalStyles.imagen}/>
                }
                <TextInput mode='outlined' placeholder='Introduce el nombre' value={nombre} onChangeText={setNombre}/>
                <TextInput mode='outlined' placeholder='Introduce el pais' value={pais} onChangeText={setPais}/>
                <TextInput mode='outlined' placeholder='Introduce la ciudad' value={ciudad} onChangeText={setCiudad}/>
                <TextInput mode='outlined' placeholder='Introduce el url de la foto' value={urlFoto} onChangeText={setUrlFoto}/>
                <TextInput mode='outlined' placeholder='Introduce la descripción' value={descripcion} onChangeText={setDescripcion} multiline={true} style={styles.cuadroTexto}/>

                <Button mode='contained' onPress={botonAceptarPulsado}>Aceptar</Button> 
                <Button mode='outlined' onPress={() => router.push('/lugares/index')}>Cancelar</Button>
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    cuadroTexto:
    {
        minHeight:120
    }
})