import { Lugar } from '@/model/Lugar'
import { StyleSheet, Text, View } from 'react-native'
import {ImageBackground} from "expo-image";

type TarjetaLugarProp = 
{
    lugar:Lugar
}

export default function TarjetaLugar({lugar}:TarjetaLugarProp) 
{
    return (
        <View style={styles.contenedor}>
            <ImageBackground source={{uri:lugar.foto}} style={styles.imagen} contentFit='cover'>
                <View style={styles.columna}>
                    <Text style={styles.titulo}>{lugar.nombre}</Text>
                    <Text style={styles.subtitulo}>{lugar.ciudad},{lugar.pais}</Text>
                </View>
            </ImageBackground>
        </View>
    )
}

const styles = StyleSheet.create({
    contenedor:{
        width:"100%",
        height:150,
        borderRadius:12,
        overflow:"hidden",
        backgroundColor:"#E8EBF0",
        elevation:4,
        shadowColor:"#000",
        shadowOffset:{width:0,height:2},
        shadowOpacity:0.3,
        shadowRadius:4,
        marginBottom:12
    },
    columna:{
        backgroundColor:"rgba(0,0,0,0.6)",
        padding:10
    },
    titulo:{
        color:"white",
        fontSize:20,
        fontWeight:"bold",
        marginBottom:4,
        textTransform:"capitalize"
    },
    subtitulo:{
        color:"#D1D5DB",
        fontSize:14
    },
    imagen:{
        flex:1,
        justifyContent:"flex-end"
    }
})