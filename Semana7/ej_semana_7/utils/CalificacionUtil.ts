import { Calificaciones, Calificacion } from '../model/model';
export function añadirAsignatura(Calificaciones : Calificaciones,NombreAsignatura: string)
{
    const ExisteCalificacion = Calificaciones.find((item) => item.Asignatura === NombreAsignatura)

    if(!ExisteCalificacion)
    {
        let NuevaCalificacion: Calificacion = {Asignatura:NombreAsignatura, nota:0};
        let CalificacionAñadida:Calificaciones = [...Calificaciones,NuevaCalificacion];
        return CalificacionAñadida;
    }

    return Calificaciones
}

//No hay codigo duplicado.

export function borrarAsignatura (Calificaciones:Calificaciones,NombreAsignatura: string)
{
    const ExisteCalificacion = Calificaciones.find((item) => item.Asignatura === NombreAsignatura)

    if(ExisteCalificacion)
    {
        let CalificacionAñadida:Calificaciones = Calificaciones.filter((item) => item.Asignatura != NombreAsignatura);
        return CalificacionAñadida;
    }

    return Calificaciones
}

export function calcularMedia (Calificaciones:Calificaciones): number
{
    let media = 0;

    if(Calificaciones.length <= 0)
    {
        return media;
    }

    for(let item of Calificaciones)
    {
        media += item.nota;
    }
    
    media = Number((media / Calificaciones.length).toFixed(2));

    return media;
}