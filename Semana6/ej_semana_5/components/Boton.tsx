import { Pressable, StyleSheet, Text, View } from 'react-native'

type BotonProp =
{
    texo:string,
    onPress: () => void
}

export default function Boton({texo,onPress}:BotonProp) 
{
    return (
        <Pressable onPress={onPress} style={({ pressed }) => [styles.boton,(pressed && styles.botonPulsado)]}>
            <Text style={styles.textoBoton}>{texo}</Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    boton:
    {
        width:"100%",
        backgroundColor:"#007AFF",
        padding:14,
        borderRadius:10
    },
    botonPulsado:
    {
        backgroundColor:"#005BBB",
    },
    textoBoton:
    {
        color:"#FFFF",
        fontSize:18,
        fontWeight:600,
        textAlign:"center"
    }
})