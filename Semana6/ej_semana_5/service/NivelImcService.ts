import { NivelesImc, NivelImc } from '../model/NivelImc';
import data from '../data/imc.json' with {type:"json"};

export const NIVELES_IMC :NivelesImc = data;

export function getNivel(imc:number):NivelImc
{
    const nivel = NIVELES_IMC.find((item)=> imc >= item.extremoInferior && imc < item.extremoSuperior)
    if(!nivel)
    {
        throw Error("Nivel de IMC no encontrado.")
    }
    return nivel;
}