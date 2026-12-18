import { Curso, CURSOS } from "../model/model";

export function getCurso(id:string):Curso
{
    const existeCurso =CURSOS.find((item) => (item.id === id));
    if(!existeCurso)
    {
        throw Error("Curso no encontrado");
    }
    return existeCurso;
}