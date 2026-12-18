import { Image, ImageSourcePropType, StyleSheet, Text, View } from 'react-native'

type FotosGaleriaProp =
{
    foto : ImageSourcePropType
}
export default function FotosGaleria({foto} : FotosGaleriaProp) 
{
    return (
        <View>
            <Image source={foto} style={styles.imagen}/>
        </View>
    )
}

const styles = StyleSheet.create({
    imagen:
    {
        width:250,
        height:300,
        marginRight:10,
        borderRadius:10
    }
})