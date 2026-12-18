import { Lugar, LugarCompleto, Lugares, NuevoLugar } from "@/model/Lugar";
import axios from "axios";
import { Platform } from "react-native";
const IP = Platform.OS==="android" ? "10.0.2.2" : "localhost"

export async function cargarLugares():Promise<Lugares>
{
    const url = `http://${IP}:3000/lugares`;
    const resultado = await axios.get<Lugares>(url);

    return resultado.data;
}

export async function CrearLugar(nombre:string,pais:string,ciudad:string,urlFoto:string,descripcion:string):Promise<Lugar>
{
    const url = `http://${IP}:3000/lugares`;
    const nuevoLugar: NuevoLugar = {
        nombre,
        pais,
        ciudad,
        foto: urlFoto,
        descripcion
    };
    const introducir = await axios.post<Lugar>(url,nuevoLugar);

    return introducir.data;
}

export async function cargarLugarCompleto(id:string):Promise<LugarCompleto>
{
    const url = `http://${IP}:3000/lugares/${id}`;
    const resultado = await axios.get<LugarCompleto>(url);

    return resultado.data;
}

export async function borrarLugar(id:string):Promise<void>
{
    const url = `http://${IP}:3000/lugares/${id}`;
    await axios.delete<LugarCompleto>(url);
}

export async function actualizarLugar(id:string,nombre:string,pais:string,ciudad:string,urlFoto:string,descripcion:string):Promise<LugarCompleto>
{
    const url = `http://${IP}:3000/lugares/${id}`;
    const LugarActualizado:NuevoLugar =
    {
        nombre,
        pais,
        ciudad,
        foto: urlFoto,
        descripcion
    }
    const resultado = await axios.put<LugarCompleto>(url,LugarActualizado);
    return resultado.data;
}