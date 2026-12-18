import { MaterialCommunityIcons } from '@expo/vector-icons'
import { StyleSheet, TextInput, View } from 'react-native'

type Icono = React.ComponentProps<typeof MaterialCommunityIcons>["name"];

type CuadroTextoProp =
{
    icono:Icono,
    placeholder:string,
    value:string,
    onChangeText:(text:string) => void
}

export default function CuadroTexto({icono,placeholder,value,onChangeText}:CuadroTextoProp) 
{
    return (
        <View style={styles.ContenedorCuadroTexto}>
            <MaterialCommunityIcons name={icono} size={24} color={"#1F1937"}/>
            <TextInput style={styles.interiorCuadroTexto} placeholder={placeholder} value={value} onChangeText={onChangeText}/>
        </View>
    )
}

const styles = StyleSheet.create({
    ContenedorCuadroTexto:
    {
        width:"100%",
        flex:1,
        flexDirection:"row",
        alignItems:"center",
        borderWidth:1,
        borderColor:"#CCC",
        backgroundColor:"#FFF",
        borderRadius:10,
        paddingHorizontal:16,
        paddingVertical:12,
        fontSize:16,
        marginBottom:16
    },
    interiorCuadroTexto:
    {
        flex:1,
        color:"#1F2937",
        marginLeft:16
    }
})