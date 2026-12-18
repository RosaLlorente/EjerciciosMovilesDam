
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Modal, StyleSheet, Switch, View } from 'react-native';
import { IconButton, MD3Theme, Searchbar, Text } from 'react-native-paper';
import { consultarEmisoras } from '../repository/RadioRepository';
import { Emisora, Emisoras } from '../model/Types';
import EmisoraCard from './EmisoraCard';
import Reproductor from './Reproductor';
import { temaClaro } from '../themes/TemaClaro';
import { temaOscuro } from '../themes/TemaOscuro';

type AppRadioProps = 
{
    tema: MD3Theme;
    setTema: (tema: MD3Theme) => void;
};

export default function AppRadio({tema,setTema}:AppRadioProps) 
{
    const [busqueda, setBusqueda] = useState<string>('');
    const [listaEmisoras,setListaEmisoras] = useState<Emisoras>([]);
    const [emisora, setEmisora] = useState<Emisora | undefined>(undefined);
    const [temaOscuroActivado, setTemaOscuroActivado] = useState<boolean>(false);
    const [offset, setOffset] = useState<number>(0);
    const [cargando, setCargando] = useState<boolean>(false);

    useEffect(() => 
    {
        cambiarTema();
    }, [temaOscuroActivado]);

    async function accionConsultarEmisoras(offsetConsulta: number = offset)
    {
        if (cargando) 
        {
        return;
        }
        try
        {
            const resultado = await consultarEmisoras({
                id: '',
                nombre: busqueda,
                icono: '',
                tags: [],
                pais: '',
                codigoPais: '',
                idioma: '',
                url: ''
            }, offsetConsulta, 10);

            setListaEmisoras(listaAnterior => [ ...listaAnterior, ...resultado ]);
            setOffset(offsetConsulta + 10);
            console.log(resultado);
        }
        catch(error)
        {
            Alert.alert
            (
                "Error",
                error instanceof Error ? error.message : "Ha ocurrido un error"
            );
        }
        finally 
        {
            setCargando(false);
        }
    }

    function buscarEmisoras() 
    {
        setListaEmisoras([]);
        setOffset(0);
        accionConsultarEmisoras(0);
    }

    function cambiarTema() 
    {
        if (temaOscuroActivado) 
        {
            setTema(temaOscuro);
        } 
        else 
        {
            setTema(temaClaro);
        }
    }
    return (
        <View style={styles.contenedor}>
            <View style={styles.filaTema}>
                <IconButton icon="weather-sunny" size={20} disabled={temaOscuroActivado}/>

                <Switch value={temaOscuroActivado} onValueChange={setTemaOscuroActivado}/>

                <IconButton icon="weather-night" size={20} disabled={!temaOscuroActivado}/>
            </View>
            <Text variant="titleLarge"> Radios del Mundo </Text>
            <Searchbar   value={busqueda} onChangeText={setBusqueda} onSubmitEditing={buscarEmisoras} onIconPress={buscarEmisoras} />
            <FlatList data={listaEmisoras} keyExtractor={(item) => item.id} renderItem={({item}) => <EmisoraCard emisora={item} setEmisora={setEmisora}/>} onEndReached={() => accionConsultarEmisoras()} onEndReachedThreshold={0.5} ListFooterComponent={() => cargando ? <ActivityIndicator size="large" /> : null} initialNumToRender={10} maxToRenderPerBatch={10}/>
            <Modal visible={emisora !== undefined} animationType="slide" transparent={true} >
                {emisora !== undefined &&
                    <Reproductor emisora={emisora} setEmisora={setEmisora}/>
                }
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        padding: 16
    },
    filaTema: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center'
    }
});
