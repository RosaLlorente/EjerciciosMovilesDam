
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  contenedorPrincipal:
  {
    width: "100%",
    flex: 1,
  },
  toolbar:
  {
    backgroundColor: "#e21818",
    paddingHorizontal: 20,
    bottom: 10,
    top: 40,
    flexDirection:"column",
    alignItems: "center",
    justifyContent:"space-between",
    padding:5,
    gap:10,
    position: "relative",
    zIndex: 10
  },
  toolbarMenu:
  {
    width:"100%",
    flexDirection:"row",
    alignItems: "center",
    justifyContent:"space-between"
  },
  titulo:
  {
    fontFamily: "Feast",
    fontSize: 45,
    color:"white"
  },
  toolbarSubmenu:
  {
    width:"100%",
    flexDirection:"row",
    alignItems: "center",
  },
  botonRedondeado:
  {
    borderWidth: 1,
    borderRadius:70,
    borderColor: "white",
    padding:10,
    color:"white",
    margin:10
  },
  ContenedorNoticias:
  {
    flex:1,
    marginTop:40
  },
  Noticia:
  {
    width:"100%",
  },
  imagenNoticias:
  {
    width:"100%",
    height:230,
  },
  ContenedorTextoNoticia:
  {
    width: "100%",
    flexDirection: "row",
    alignItems: "stretch",
  },
  Contenedor1TNoticias:
  {
    backgroundColor:"#F2F2F2",
    padding:10,
    flex: 1,
    flexDirection: "column",
    alignItems:"center",
    justifyContent: "center",
    height: 90
  },
  Contenedor2TNoticias:
  {
    backgroundColor: "#363434",
    padding: 10,
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    height: 90
  },
  Contenedor3TNoticias:
  {
    backgroundColor: "#e21818",
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    height: 90
  },
  imagenContenedorTNoticias:
  {
    width:48,
    height:48,
    resizeMode: "contain",
  },
  textoContenedorTNoticias:
  {
    color:"#adadad",
    fontWeight:"bold",
    fontSize:14
  },
  Puntuacion1:
  {
    padding:10,
    flexDirection:"row"

  },
  Puntuacion2:
  {
    padding:5
  },
  Puntuacion3:
  {
    height:25,
    borderTopColor:"#710606",
    borderTopWidth:1,
    width:"100%",
    padding:0.5,
    backgroundColor: "#ce0000",
    justifyContent:"center"
  },
  PuntuacionT:
  {
    color:"white",
    fontWeight: "bold",
    fontSize:32,
    width:"50%",
    textAlign:"center"
  },
  LineaVertical:
  {
    borderColor:"white",
    borderWidth:1,
    backgroundColor: "white",
  },
  PuntuacionT2:
  {
    color:"white",
    fontWeight: "bold",
    textAlign:"center",
  },
  Titular:
  {
    fontWeight: "bold",
    fontSize:25,
    padding:10
  }
})
