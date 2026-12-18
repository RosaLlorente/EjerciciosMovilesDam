import { MD3LightTheme } from 'react-native-paper';

export const TemaOscuro = 
{
    ...MD3LightTheme,
    colors: 
    {
        ...MD3LightTheme.colors,
        primary: '#2DD4BF',
        onPrimary: '#042F2E',
        primaryContainer: '#134E4A',
        onPrimaryContainer:'#CCFBF1',
        secondary: '#60A5FA',
        onSecondary: '#0F172A',
        secondaryContainer: '#1E3A8A',
        onSecondaryContainer: '#dbeafe',
        background: '#0F172A',
        surface: '#1e293b',
        surfaceVariant: '#334155',
        onBackground: "#f8fafc",
        onSurface:"#f8fafc",
        onSurfaceVariant: "#cbd5e1",
        outline: "#475569",
        outlineVariant:"#334155",
        errors:"#f87171"
    },
};