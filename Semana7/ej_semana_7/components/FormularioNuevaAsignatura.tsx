import { useState } from 'react';
import { StyleSheet} from 'react-native'
import { Button, Dialog, Text, TextInput } from 'react-native-paper';

type FormularioNuevaAsignaturaProp =
{
    visible:boolean,
    onPressAceptar:(nombre:string) => void,
    onPressCancelar: () => void
}

export default function FormularioNuevaAsignatura({visible,onPressAceptar,onPressCancelar}:FormularioNuevaAsignaturaProp) 
{
    const [nombre, setNombre] = useState<string>("");
    return (
            <Dialog visible={visible} onDismiss={onPressCancelar}>
                <Dialog.Icon icon='book-open-variant'/>
                <Dialog.Title>Nueva asignatura</Dialog.Title>
                <Dialog.Content>
                    <Text variant="bodyMedium">Introduce el nombre de la asignatura que quieres añadir:</Text>
                    <TextInput left={<TextInput.Icon icon="book-education-outline" />} value={nombre} onChangeText={setNombre} placeholder="Nombre de la asignatura"/>
                </Dialog.Content>
                <Dialog.Actions>
                    <Button mode='text' onPress={onPressCancelar}>Cancelar</Button>
                    <Button icon={"check"} mode='contained' onPress={() => onPressAceptar(nombre)}>Aceptar</Button>
                </Dialog.Actions>
            </Dialog>
    )
}

const styles = StyleSheet.create({})