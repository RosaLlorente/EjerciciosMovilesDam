import { StyleSheet, View } from 'react-native'
import { Calificacion } from '../model/model';
import { IconButton, Surface, Text } from 'react-native-paper';

type VisorCalificacionProp =
{
    calificacion:Calificacion,
    onPressSubirNota:() => void;
    onPressBajarNota:() => void;
    onPressBorrarAsignatura:() => void;
}

export default function VisorCalificacion({calificacion,onPressSubirNota,onPressBajarNota,onPressBorrarAsignatura}:VisorCalificacionProp) 
{
    return (
        <Surface style={styles.contenedorPrincipal} elevation={4}>
            <View style={styles.grupoIzquierdo}> 
                <IconButton icon={"delete"} size={24} iconColor='gray' onPress={onPressBorrarAsignatura}/>
                <Text variant='titleMedium'>{calificacion.Asignatura}</Text>
            </View>
            <View style={styles.grupoDerecho}> 
                <IconButton icon={"minus"} size={24} containerColor='#D32F2F' iconColor="white" onPress={onPressBajarNota}/>
                <Text variant='headlineMedium' style={styles.texto}>{calificacion.nota}</Text>
                <IconButton icon={"plus"} size={24} containerColor='#2E7D32' iconColor="white" onPress={onPressSubirNota}/>
            </View>
        </Surface>
    )
}

const styles = StyleSheet.create({
    contenedorPrincipal:
    {
        flexDirection:"row",
        alignItems:"center",
        justifyContent: "space-between",
        backgroundColor:"#E9EEF3",
        marginVertical:6,
        borderRadius:8,
    },
    grupoIzquierdo: 
    {
        flexDirection: "row",
        alignItems: "center"
    },
    grupoDerecho: 
    {
        flexDirection: "row",
        alignItems: "center",
        gap: 4
    },
    texto:
    {
        fontSize:25,
        fontWeight:"bold"
    }
})