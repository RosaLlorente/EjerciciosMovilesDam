import { ColorValue } from "react-native";

export interface NivelImc
{
    id:number,
    categoria:string,
    extremoInferior:number,
    extremoSuperior:number,
    consejo:string,
    color:ColorValue
}
export type NivelesImc = Array<NivelImc>;