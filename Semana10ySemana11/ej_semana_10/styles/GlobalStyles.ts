import { StyleSheet } from 'react-native';

export const GlobalStyles = StyleSheet.create(
{
    contenedor: {
        flex: 1,
        width:"100%",
        backgroundColor: '#F0F2F5',
        padding: 12,
        gap:12
    },
    titulo: {
        marginVertical:32,
        fontWeight:"bold",
        textAlign:"center"

    },
    imagen: {
        width:"100%",
        height:310,
        aspectRatio:1,
        justifyContent:"center",
        marginBottom:20,
        borderRadius:25,
        resizeMode:"cover"
    },
});