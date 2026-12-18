import { ColorValue, StyleSheet, Text, View } from 'react-native'

type TituloProps = 
{
    texto:string,
    color: ColorValue
}

export default function Titulo({texto,color}:TituloProps) 
{
    return (
        <View>
            <Text style={[styles.titulo, { color: color }]}>{texto}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    titulo:{
        fontSize:24,
        fontWeight:"bold",
        marginVertical:20,
    }
})