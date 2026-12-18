import { useColorScheme } from "@/components/useColorScheme.web";
import { temaClaro, temaOscuro } from "@/themes/TemaClato";
import { MD3Theme } from "react-native-paper";

export function useTema(): MD3Theme 
{
    const esquema = useColorScheme();

    if (esquema === 'dark') 
    {
        return temaOscuro;
    }

    return temaClaro;
}