import { Image, StyleSheet, Text, View } from 'react-native'
import { Pais } from '../model/Pais'

type VisorPaisProp =
{
    Pais:Pais
}

export default function VisorPais({Pais}:VisorPaisProp) 
{
    return (
        <View style={styles.contenedorPrincipal}>
            <View style={styles.contenedorBandera}>
                <Image source={{uri: `https://flagsapi.com/${Pais.country_id}/flat/64.png`}} style={styles.imagen}/>
            </View>
            <View>
                <Text style={styles.TextoP}>{Pais.nombre}</Text>
                <Text style={styles.TextoProb}>Probabilidad: {(Pais.probability*100).toFixed(0)}%</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    contenedorPrincipal:
    {
        flex:1,
        flexDirection:"row",
        padding:12,
        marginHorizontal:16,
        marginVertical:6,
        borderRadius: 10,
        backgroundColor:"white"
    },
    contenedorBandera:
    {
        width:64,
        height:48,
        backgroundColor:"#EEE",
        borderRadius:4,
        marginRight:12
    },
    imagen:
    {
        width:64,
        height:48
    },
    TextoP:
    {
        fontSize:16,
        fontWeight:"600",
        color:"rgb(3,3,3)",
    },
    TextoProb:
    {
        fontSize:14,
        color:"rgb(5,5,5)",
        marginTop:2
    }

})