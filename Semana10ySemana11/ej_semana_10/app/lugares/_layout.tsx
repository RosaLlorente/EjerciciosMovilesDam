
import { useTema } from '@/hooks/useTema';
import { Stack } from 'expo-router';

export default function Layout() 
{

    const tema = useTema();

    return (
        <Stack screenOptions=
        {{
            headerStyle: {
                backgroundColor: tema.colors.primary
            },
            headerTintColor: tema.colors.surface
        }}>
            <Stack.Screen name="index" options={{ title: "Lugares del Mundo" }}/>
        </Stack>
    );
}
