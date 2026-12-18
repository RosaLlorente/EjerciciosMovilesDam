import AsyncStorage from "@react-native-async-storage/async-storage";
import { Paises } from "../model/Pais";

export async function ponerNombreCache(nombre:string,Paises:Paises)
{
    let PaisesJson = JSON.stringify(Paises);

    await AsyncStorage.setItem(nombre, PaisesJson);
}

export async function getNombreCache(nombre:string)
{
    let PaisesJson = await AsyncStorage.getItem(nombre);

    if (PaisesJson == null) 
    {
        throw new Error("No se encuentra el nombre en el Async Storage");
    }

    let paises: Paises = JSON.parse(PaisesJson);

    return paises;
}