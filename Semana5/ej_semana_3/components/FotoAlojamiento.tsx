
import { Image, ImageSourcePropType, StyleSheet, View } from 'react-native'

type FotoAlojamientoProp = {
    foto: ImageSourcePropType
}

export default function FotoAlojamiento({ foto }: FotoAlojamientoProp) 
{
    return (
        <View style={styles.contenedor}>
            <Image source={foto} style={[styles.image]} />
        </View>
    )
}

const styles = StyleSheet.create({
    contenedor: {
        width: "48%",
        aspectRatio: 1,
        margin: "1%"
    },
    image: {
        width: "100%",
        height: "100%",
        borderRadius: 5,
    }
})
