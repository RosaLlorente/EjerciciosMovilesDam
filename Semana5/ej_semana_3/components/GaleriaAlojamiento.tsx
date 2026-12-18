import { FlatList, ImageSourcePropType, StyleSheet, Text, View } from 'react-native'
import FotoAlojamiento from './FotoAlojamiento'

type GaleriaAlojamientoProp =
{
    fotos: Array<ImageSourcePropType>
}

export default function GaleriaAlojamiento({fotos} : GaleriaAlojamientoProp) 
{
    return (
        <FlatList data={fotos} keyExtractor={(_, index) => index.toString()} 
        renderItem={({ item }) => <FotoAlojamiento foto={item} />} scrollEnabled={false}
        numColumns={2} style={styles.fondo}/>
    )
}

const styles = StyleSheet.create({
    fondo:
    {
        backgroundColor:"black",
        borderRightWidth:5,
        borderBlockColor: "black",
    }
})