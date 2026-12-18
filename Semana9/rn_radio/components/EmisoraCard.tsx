import { FlatList, StyleSheet, View } from 'react-native'
import React from 'react'
import { Emisora } from '../model/Types';
import { Avatar, Card, Chip, Text } from 'react-native-paper';

type EmisoraCardProp =
{
    emisora:Emisora,
    setEmisora:(emisora: Emisora) => void
}

export default function EmisoraCard({emisora,setEmisora}:EmisoraCardProp) 
{
    return (
        <Card onPress={() => setEmisora(emisora)}>
            <Card.Title title={emisora.nombre} subtitle={`${emisora.pais} - ${emisora.idioma}`} left={(props) => <Avatar.Image {...props} source={{ uri: emisora.icono }}/>} />
            <Card.Content>
                <FlatList data={emisora.tags} keyExtractor={(item, index) => `${item}-${index}`} horizontal renderItem={({item}) => <Chip>{item}</Chip>}/> 
            </Card.Content>
        </Card>
    )
}

const styles = StyleSheet.create({})