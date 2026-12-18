
import { useEffect, useRef, useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, View } from 'react-native';
import { Emisora } from '../model/Types';
import { useTheme, IconButton, Text } from 'react-native-paper';
import Slider from '@react-native-community/slider';
import { Audio } from 'expo-av';

type ReproductorProp = 
{
    emisora: Emisora;
    setEmisora: (emisora: Emisora | undefined) => void;
};

export default function Reproductor({ emisora, setEmisora }: ReproductorProp) 
{
    const radio = useRef(new Audio.Sound());
    const [reproduciendo, setReproduciendo] = useState<boolean | undefined>(false);
    const [volumen, setVolumen] = useState<number>(1);

    const tema = useTheme();

    useEffect(() => 
    {
        async function cambiarVolumen() 
        {
                try 
                {
                    const estado = await radio.current.getStatusAsync();

                    if (estado.isLoaded) {
                        await radio.current.setVolumeAsync(volumen);
                    }
                } 
                catch (error) 
                {
                    Alert.alert("Error", "No se ha podido cambiar el volumen");
                }
        } 
        cambiarVolumen();
    }, [volumen]);

    async function reproducir() 
    {
        try 
        {
            await radio.current.loadAsync( { uri: emisora.url }, { shouldPlay: true });
            setReproduciendo(true);
        } 
        catch (error) 
        {
            Alert.alert(
                "Error",
                error instanceof Error ? error.message : "No se ha podido reproducir la emisora"
            );
            setReproduciendo(false);
        }
    }

    async function detenerReproduccion() 
    {
        try 
        {
            const estado = await radio.current.getStatusAsync();

            if (estado.isLoaded) 
            {
                await radio.current.stopAsync();
            }

            setReproduciendo(false);
        } 
        catch (error) 
        {
            Alert.alert("Error", "No se ha podido detener la reproducción");
        }
    }

    function playPulsado() 
    {
        if (reproduciendo === false) 
        {
            reproducir();
        }
        else 
        {
            detenerReproduccion();
        }
    }

    return (
        <View style={styles.contenedor}>
            <Pressable style={styles.fondo} onPress={() => { detenerReproduccion(); setEmisora(undefined); }} />
                <View style={[ styles.panel, { backgroundColor: tema.colors.elevation.level3 } ]}>
                    <Image source={{ uri: emisora.icono }} style={styles.imagen} resizeMode="contain" />
                    <Text variant="titleLarge"> {emisora.nombre} </Text>
                    <Text> {emisora.pais}
                        {
                            emisora.codigoPais && 
                            <Image source={{  uri: `https://flagsapi.com/${emisora.codigoPais}/flat/32.png` }} style={styles.bandera} />
                        }
                    </Text>
                    <IconButton icon={ reproduciendo === true ? 'pause-circle' : 'play-circle' } iconColor={tema.colors.primary} size={64} loading={reproduciendo === undefined}  onPress={playPulsado}/>

                    <View style={styles.filaVolumen}>
                        <IconButton  icon="volume-low" size={22} iconColor={tema.colors.onSurfaceVariant}/>
                        <Slider value={volumen} onValueChange={setVolumen} minimumValue={0} maximumValue={1} step={0.01} style={styles.slider}/>
                        <IconButton icon="volume-high" size={22} iconColor={tema.colors.onSurfaceVariant}/>
                    </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({

    contenedor: 
    {
        flex: 1
    },
    fondo: 
    {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)'
    },
    panel: 
    {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        padding: 16,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        alignItems: 'center'
    },
    imagen: 
    {
        width: '100%',
        height: 200
    },
    bandera: 
    {
        width: 32,
        height: 32
    },
    filaVolumen: 
    {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%'
    },
    slider: 
    {
        flex: 1
    }

});
