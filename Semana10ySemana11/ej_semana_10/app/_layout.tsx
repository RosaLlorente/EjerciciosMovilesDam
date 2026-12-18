
import { Tabs } from 'expo-router';
import { PaperProvider } from 'react-native-paper';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useTema } from '@/hooks/useTema';

export default function Layout() {

    const tema = useTema();

    return (
        <PaperProvider theme={tema}>
            <Tabs screenOptions=
            {{
                    headerShown: false,

                    tabBarActiveTintColor: tema.colors.primary,
                    tabBarInactiveTintColor: tema.colors.onSurfaceDisabled,

                    tabBarStyle: {
                        backgroundColor: tema.colors.surface,
                        borderTopColor: tema.colors.outlineVariant,
                        borderTopWidth: 1
                    }
            }}>
                <Tabs.Screen name="lugares"
                    options={{
                        title: "Lugares",
                        tabBarIcon: () => (<MaterialCommunityIcons name="earth"/>)}}/>

                <Tabs.Screen
                    name="quiz"
                    options={{
                        title: "Busqueda",
                        tabBarIcon: () => (<MaterialCommunityIcons name="brain"/>)}}/>

                <Tabs.Screen
                    name="Consejos"
                    options={{
                        title: "Consejos",
                        tabBarIcon: () => ( <MaterialCommunityIcons name="lightbulb-on-outline"/>)}}/>
            </Tabs>
        </PaperProvider>
    );
}
