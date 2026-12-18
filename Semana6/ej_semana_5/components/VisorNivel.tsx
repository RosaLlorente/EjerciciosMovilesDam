import { StyleSheet, Text, View } from 'react-native'
import { NivelImc } from '../model/NivelImc'

type VisorNivelProp =
{
    nivel: NivelImc,
    seleccionado:boolean
}

export default function VisorNivel({nivel,seleccionado}: VisorNivelProp) 
{
    return (
        <View style={[styles.contenedor,seleccionado && styles.contenedorDestacado]}>
            <Text style={styles.texto}>{nivel.categoria}({nivel.extremoInferior}{nivel.extremoSuperior})</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    contenedor:
    {
        width:"100%",
        paddingVertical:7,
        paddingHorizontal:15,
        borderRadius:20,
        marginVertical:5,
        opacity:0.4
    },
    contenedorDestacado:
    {
        borderWidth:2,
        borderColor:"#00000040",
        opacity:1
    },
    texto:
    {
        fontSize:14,
        color:"#1A1A1A"
    }
})