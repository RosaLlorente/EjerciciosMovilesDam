export interface Pais {
    country_id: string;
    probability: number;
    nombre:string
}

export interface Paises {
    count: number;
    name: string;
    country: Pais[];
}