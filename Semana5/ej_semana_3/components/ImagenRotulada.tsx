import { ColorValue, ImageBackground, ImageSourcePropType, StyleSheet, Text, View } from 'react-native'

type ImagenRotuladaProps = 
{
    foto: ImageSourcePropType,
    texto: string,
    color: ColorValue
}

export default function ImagenRotulada({foto,texto,color}: ImagenRotuladaProps) 
{
    return (
        <ImageBackground source={foto} style={styles.ImageBackground}>
            <Text style={[styles.titulo,{color:color}]}>{texto}</Text>
        </ImageBackground>
    )
}

const styles = StyleSheet.create({
    titulo:
    {
        fontFamily: "../assets/BebasNeue-Regular.ttf",
        fontSize:48,
        textShadowColor: "#000",
        textShadowOffset:{
            width: 0,
            height: 3
        },
        textShadowRadius: 4.65,
        elevation: 6
    },
    ImageBackground:{
        width:"100%",
        height:200
    }
})