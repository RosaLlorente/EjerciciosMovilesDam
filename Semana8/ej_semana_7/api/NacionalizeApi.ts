import axios from "axios";
import { Paises } from "../model/Pais";

export async function consultarApiNacionalize(nombre:string):Promise<Paises>
{
    const url = `https://api.nationalize.io/?name=${nombre}`
    const respuesta = await axios.get<Paises>(url)
    return respuesta.data
}