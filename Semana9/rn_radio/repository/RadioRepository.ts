import axios from "axios";
import { Emisora, Emisoras } from '../model/Types';


export async function consultarEmisoras(emisora: Emisora,offset: number,limit: number) 
{
    if (!emisora || !emisora.nombre)
    {
        throw Error("La emisora esta vacia");
    }

    const nombreCodificado = encodeURIComponent(emisora.nombre);

    //La url del enunciado me daba error al realizar peticiones.
    const url = `https://de1.api.radio-browser.info/json/stations/byname/${nombreCodificado}`;

    const respuesta = await axios.get(url,
    {
        params: 
        {
            offset: offset,
            limit: limit
        }
    });

    const emisorasEncontradas: Emisoras = respuesta.data.map(
    (item: any) => 
    ({
        id: item.stationuuid,
        nombre: item.name,
        icono: item.favicon || "https://llerena.org/wp-content/uploads/2017/11/imagen-no-disponible-1.jpg",
        tags: item.tags ? item.tags.split(",").slice(0, 8) : [],
        pais: item.country,
        codigoPais: item.countrycode,
        idioma: item.language,
        url: item.url_resolved || item.url
    }));

    return emisorasEncontradas;
}