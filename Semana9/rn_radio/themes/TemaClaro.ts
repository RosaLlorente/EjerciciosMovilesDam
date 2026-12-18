import { MD3LightTheme } from "react-native-paper";

export const temaClaro = 
{
    ...MD3LightTheme,
    roundness: 12,
    colors: {
        ...MD3LightTheme.colors,
        background:"#F6F7FB",
        secondaryContainer: "#E8ECFF",
        onSecondaryContainer: "#2C2F6C",
        onSurface: "#1F1F28",
        onSurfaceVariant: "#6B6F8A",
        elevation:{
            level0: "transparent",
            level1: "#FFFFFF",
            level2: "#F9FAFF",
            level3: "#EEF1FF",
            level4: "#E6E9F5",
            level5: "#DEE2F0",
        }
    }
}