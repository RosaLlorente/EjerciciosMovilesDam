import {ColorSchemeName, Image, Text, View } from 'react-native'

const IMAGENES =
{
    "light" : require("../assets/granada_light.jpg"),
    "dark" : require("../assets/granada_dark.jpg")
}

type CabeceraProps =
{
    tema : ColorSchemeName
}

export default function Cabecera(tema : CabeceraProps) 
{
    const imagen = tema.tema === "light" ? IMAGENES.light : IMAGENES.dark;
    return (
        <View>
            <Image source={imagen} style={{width:'100%', height:250}}/>
        </View>
    )
}
