
import { useState } from 'react';
import { StyleSheet, View, Pressable } from 'react-native';
import { Button, TextInput } from 'react-native-paper';

type ConsultadorNombreProp = 
{
    onConsultar: (nombre: string) => void;
    bloqueado:boolean
}

export default function ConsultadorNombre({ onConsultar,bloqueado }: ConsultadorNombreProp) 
{
    const [nombre, setNombre] = useState<string>("");

    return (
        <Pressable style={styles.contenedorPrincipal} disabled={bloqueado}>
            <TextInput mode="outlined" style={styles.cuadroTexto} label="Nombre" value={nombre} onChangeText={setNombre} readOnly={bloqueado}/>
            <Button mode="contained" style={[styles.boton,bloqueado && { opacity: 0.4 } ]} onPress={() => onConsultar(nombre)} buttonColor="#2563EB" textColor="white"> Consultar </Button>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    contenedorPrincipal: 
    {
        flexDirection: "row",
        padding: 20,
        gap: 12,
        alignItems: "center",
    },
    cuadroTexto: 
    {
        flex: 1,
        backgroundColor: "white",
    },
    boton: 
    {
        borderRadius: 8,
    }
});
