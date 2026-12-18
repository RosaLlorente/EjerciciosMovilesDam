import { FlatList, ImageRequireSource, ImageSourcePropType, StyleSheet, Text, View } from 'react-native'
import FotosGaleria from './FotosGaleria'

type GaleriaFotosProps = 
{
    fotos : Array<ImageSourcePropType>
}

export default function GaleriaFotos({fotos}:GaleriaFotosProps) 
{
    return (
        <View style={{height:300}}>
            <FlatList data={fotos} keyExtractor={(_, index) => index.toString()} horizontal={true} renderItem={({ item }) => <FotosGaleria foto={item} />}>
            </FlatList>
        </View>
    )
}

const styles = StyleSheet.create({})