import { FlatList, StyleSheet, Text, View } from 'react-native'
import { NIVELES_IMC } from '../service/NivelImcService'
import VisorNivel from './VisorNivel'

type CajaImcProp =
{
    idDestacado:number
}

export default function CajaImc({idDestacado}:CajaImcProp) 
{
    return (
        <View>
            <FlatList data={NIVELES_IMC} renderItem={({item}) => (item.id === idDestacado) && <VisorNivel nivel={item} seleccionado = {true}/>} 
                key={idDestacado} scrollEnabled = {false}/>
        </View>
    )
}

const styles = StyleSheet.create({})