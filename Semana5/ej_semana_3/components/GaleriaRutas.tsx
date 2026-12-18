import { ColorValue, FlatList, ImageSourcePropType, StyleSheet, Text, View } from 'react-native'
import ImagenRotulada from './ImagenRotulada';

type GaleriaRutasProps = 
{
    fotos: Record<string,ImageSourcePropType>,
    color: ColorValue
}

export default function GaleriaRutas({fotos,color}:GaleriaRutasProps) 
{
    const listaLugares = Object.keys(fotos);
    return (
        <View>
            <FlatList data={listaLugares} keyExtractor={(item) => item} renderItem={({item}) =>
                <ImagenRotulada texto={item} color={color} foto={fotos[item]}/>} scrollEnabled={false}/>
        </View>
    )
}

const styles = StyleSheet.create({})