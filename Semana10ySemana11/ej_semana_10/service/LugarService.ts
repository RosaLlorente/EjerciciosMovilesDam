import { Lugar, LugarCompleto, Lugares } from "@/model/Lugar";
import { cargarLugares as obtenerLugares,CrearLugar as nuevoLugar,cargarLugarCompleto as cargarLugar,borrarLugar as borrar,actualizarLugar as actualizar} from "@/repository/LugarRepository";

export async function cargarLugares():Promise<Lugares>
{
    const lugaresCargados:Lugares = await obtenerLugares();

    return lugaresCargados;
}

export async function crearLugar(nombre:string,pais:string,ciudad:string,urlFoto:string,descripcion:string):Promise<Lugar>
{
    if(nombre === null || nombre === "")
    {
        throw new Error("El nombre no puede dejarse vacío");
    }
    const CrearLugar:Lugar = await nuevoLugar(nombre,pais,ciudad,urlFoto,descripcion);

    return CrearLugar;
}

export async function cargarLugarCompleto(id:string):Promise<LugarCompleto>
{
    const lugarCargado:LugarCompleto = await cargarLugar(id);

    return lugarCargado;
}

export async function borrarLugar(id:string):Promise<void>
{
    borrar(id);
}

export async function actualizarLugar(id:string,nombre:string,pais:string,ciudad:string,urlFoto:string,descripcion:string):Promise<LugarCompleto>
{
    const lugarActualizado:LugarCompleto = await actualizar(id,nombre,pais,ciudad,urlFoto,descripcion);
    return lugarActualizado;
}