import axios from "axios";
import { Paises } from "../model/Pais";
import { getNombreCache, ponerNombreCache } from "../cache/NombresCache";

export async function obtenerProbabilidades(nombre:string):Promise<Paises>
{
    if(nombre == null || nombre === "")
    {
        throw Error("El nombre esta vacio");
    }
    
    let cache = getNombreCache(nombre);
    if (cache != null)
    {
        return cache;
    }

    const url = `https://api.nationalize.io/?name=${nombre}`
    const respuesta = await axios.get<Paises>(url)
    /*for(let item of respuesta.data.country)
    {
        item.nombre = await consultarNombrePais(item.country_id);
    }*/
    const paises = respuesta.data.country;
    const paisesConNombre = await Promise.all(
        paises.map
        (async (item) => 
            ({...item,nombre: await consultarNombrePais(item.country_id)})
        ));
    
    respuesta.data.country = paisesConNombre;
    ponerNombreCache(nombre,respuesta.data);

    return respuesta.data;
}

export async function consultarNombrePais(codigoPais: string): Promise<string> 
{

    const url = `https://api.worldbank.org/v2/es/country/${codigoPais}?format=json`;

    const respuesta = await axios.get(url);

    const datosPais = respuesta.data[1];
    const pais = datosPais[0];
    const nombre = pais.name;

    return nombre;
}