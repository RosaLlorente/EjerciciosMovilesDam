import { ScrollView, StyleSheet, View,useColorScheme, Image } from 'react-native'
import 
{ 
  Appbar, 
  Avatar, 
  Badge, 
  Button, 
  Card, 
  Chip, 
  Divider, 
  FAB, 
  List, 
  MD3LightTheme, 
  PaperProvider, 
  ProgressBar, 
  Searchbar, 
  SegmentedButtons, 
  Surface, 
  Text, 
  TextInput, 
  useTheme 
} from 'react-native-paper'
import { TemaClaro } from './themes/TemaClato';
import { TemaOscuro } from './themes/TemaOscuro';

export function getRootComponent()
{
  const esquema = useColorScheme();

  const tema = esquema === 'dark'
    ? TemaOscuro
    : TemaClaro;

  return (
    <PaperProvider theme={tema}>
      <App/>
    </PaperProvider>
  )
}

export default function App() 
{
  const tema = useTheme();
  const styles = StyleSheet.create({
  contenedorPrincipal:
  {
    width:'100%',
    backgroundColor: tema.colors.background,
  },
  titulo: 
  {
    color: tema.colors.onPrimary,
    fontWeight: 'bold'
  },
  AvatarStyle:
  {
    marginRight:12,
    backgroundColor: tema.colors.secondary
  },
  contenedorSecundario:
  {
    padding:16,
    paddingBottom:100,
    gap:16
  },
  SearchbarStyle:
  {
    marginTop: 8,
    backgroundColor: tema.colors.background,
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: tema.colors.outline,
    width: '100%'
  },
  SearchbarInput: {
    color: tema.colors.onSurface,
  },
  SegmentedButtons:
  {
    marginTop:8
  },
  Card:
  {
    marginTop:8,
    backgroundColor: tema.colors.surface
  },
  CardAvatar:
  {
    backgroundColor: tema.colors.primaryContainer
  },
  BadgeStyle:
  {
    marginRight:16
  },
  fila:
  {
    flexDirection:"row",
    gap:8,
    marginTop: 16
  },
  TextCardContent2:
  {
    marginTop:20,
  },
  ProgressBar:
  {
    marginTop:8,
  },
  surface:
  {
    marginTop:8,
    backgroundColor: tema.colors.surface,
    borderRadius: tema.roundness
  },
  TextInput:
  {
    marginTop: 8
  },
  fab:
  {
    position: "absolute",
    right: 16,
    bottom: 16
  },
  imagen:
  {
    width: "100%",
    height: 200,
    borderRadius:5,
    resizeMode: "cover"

  }
  })

  return (
    <View style={styles.contenedorPrincipal}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Appbar.Header elevated={true} style={{backgroundColor: tema.colors.primary}}>
          <Appbar.Action icon={"menu"} iconColor={tema.colors.onPrimary}/>
          <Appbar.Content title="Excursiones Roberto" titleStyle={styles.titulo}/>
          <Appbar.Action icon={"bell-outline"} iconColor={tema.colors.onPrimary}/>
          <Avatar.Icon icon={"account"} size={36} style={styles.AvatarStyle}/>
        </Appbar.Header>
        <View style={styles.contenedorSecundario}>
          <Searchbar placeholder='Buscar ofertas' iconColor={tema.colors.onSurface} placeholderTextColor={tema.colors.onSurfaceVariant} inputStyle={styles.SearchbarInput} style={styles.SearchbarStyle} value='a'/>
        </View>
        <SegmentedButtons buttons={[{value:"home",label:"Inicio",icon:"home-outline"},{value:"ofertas",label:"Ofertas",icon:"chart-line"},{value:"settings",label:"Ajustes",icon:"cog-outline"}]} value={"ofertas"} style={styles.SegmentedButtons}/>
        <Card mode="elevated" elevation={2} style={styles.Card}>
          <Image source={require("./assets/alhambra.jpg")} style={styles.imagen}/>
          <Card.Title title="Vista la Alhambra" subtitle="Granada,España" left={() => <Avatar.Icon icon="castle" size={42} style={styles.CardAvatar}/>} right={(props) => <Badge {...props} style={styles.BadgeStyle}>Alta demanda</Badge>} />
          <Card.Content>
            <Text variant='bodyMedium'>La Alhambra es un conjunto monumental de origen nazarí situado en Granada,reconocido por su impresionante arquitectura,jardines y palacios.</Text>
            <View style={styles.fila}>
              <Chip icon={"check-circle"}>Activo</Chip>
              <Chip icon={"calendar"}>Fechas libres</Chip>
              <Chip icon={"star-outline"}>Favorito</Chip>
            </View>
            <Text variant='labelMedium' style={styles.TextCardContent2}>Plazas libres</Text>
            <ProgressBar progress={0.72} color={tema.colors.primary} style={styles.ProgressBar}/>
            <Card.Actions>
              <Button>Cancelar</Button>
              <Button>Abrir</Button>
            </Card.Actions>
          </Card.Content>
        </Card>
        <Surface style={styles.surface}>
          <List.Item title="Notificaciones" description="Recibir avisos de nuevas ofertas" left={(props)=> <List.Icon {...props} icon={"bell-outline"}/>}/>
          <Divider></Divider>
          <List.Item title="Tema" description="Cambiar el tema de colores de la app" left={(props) => <List.Icon {...props} icon={"palette-outline"}/>}/>
        </Surface>
        <TextInput mode="outlined" label="Presupuesto disponible" left={<TextInput.Icon icon="crash"/>} right={<TextInput.Icon icon={"currency-eur"}/>}></TextInput>
        <Button mode="contained-tonal" icon={"tag-outline"}>Mostrar ofertas</Button>
      </ScrollView>
      <FAB icon={"plus"} label='Nuevo' color={tema.colors.primary} style={[styles.fab,{backgroundColor:tema.colors.onPrimary}]}/>
    </View>
  )
}

