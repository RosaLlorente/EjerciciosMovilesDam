import { StyleSheet, View } from 'react-native'
import { Text, TextInput } from 'react-native-paper';

type CuadroTextoRotuladoProp =
{
    rotulo:string,
    placeholder:string,
    value:string,
    onChangeText:(text:string) => void;
}

export default function CuadroTextoRotulado({rotulo,placeholder,value,onChangeText}: CuadroTextoRotuladoProp) 
{
    return (
        <View>
            <Text variant='titleSmall'>{rotulo}</Text>
            <TextInput mode='outlined' placeholder={placeholder} value={value} onChangeText={onChangeText}/>
        </View>
    )
}

const styles = StyleSheet.create({
    contenedorPrincipal:
    {
        marginBottom:6
    }
})