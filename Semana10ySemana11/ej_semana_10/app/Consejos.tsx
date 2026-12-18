
import { View, Text, StyleSheet } from 'react-native';

export default function Consejos() {
    return (
        <View style={styles.contenedor}>
            <Text>Consejos</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    }
});
