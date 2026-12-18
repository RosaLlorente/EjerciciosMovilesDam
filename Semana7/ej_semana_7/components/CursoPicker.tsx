import { StyleSheet, View } from 'react-native'
import { Text, TextInput } from 'react-native-paper';
import { Curso } from '../model/model';
import { Picker } from '@react-native-picker/picker';
import { useState } from 'react';

type CursoPickerProps =
{
    rotulo:string,
    curso:Curso,
    onChangeCurso:(curso:Curso) => void;
}

export function CursoPicker({rotulo,curso,onChangeCurso}: CursoPickerProps) 
{
    const [idCursoSeleccionado,setIdCursoSeleccionado] = useState<string>(curso.id);


    return (
        <View>
            <Text variant='titleSmall'>{rotulo}</Text>
            <View style={styles.contenedorPrincipal}>
                <Picker style={styles.pickerContenedor} selectedValue={idCursoSeleccionado} onValueChange={(nuevoId) => 
                {
                    setIdCursoSeleccionado(nuevoId);
                    const nuevoCurso: Curso = { ...curso, id: nuevoId };
                    onChangeCurso(nuevoCurso);}}>
                    <Picker.Item label='1º DAM' value='1 DAM' style={styles.Picker} />
                    <Picker.Item label='2º DAM' value='2 DAM' style={styles.Picker}/>
                </Picker>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    contenedorPrincipal:
    {
        marginBottom:6
    },
    pickerContenedor:
    {
        borderWidth:1,
        borderColor:"#79747E",
        borderRadius:4,
        backgroundColor:"#FFFBFE"
    },
    Picker:
    {
        marginLeft:8,
        color:"#1C1B1F"
    }
})