import { giphyApi } from "../api/giphy.api";
import type { Gif } from "../interfaces/Gif.interface";
import type { GiphyResponse } from "../interfaces/Giphy.response";





// 🔹 Esta función pide a la API de Giphy los gifs según lo que el usuario busque.
export const getGifsByQuery = async (consultaBarraDeBusqueda: string): Promise<Gif[]> => {
    // 🔹 Hacemos una llamada a la URL base de búsqueda de Giphy
    //    axios.get() envía una petición HTTP GET (como cuando entras en una web)
    const response = await giphyApi<GiphyResponse>("/search", {
        // await = espera a que lleguen los datos (porque tarda un poco).

        // 🔹 params es un objeto con los parámetros que se añaden automáticamente a la URL.
        params: {
            q: consultaBarraDeBusqueda, // 🔹 El texto que el usuario escribió en la barra de búsqueda.
            limit: 10, // 🔹 Número máximo de gifs que queremos recibir
        },
    });

    return response.data.data.map((gif) => ({
        // response.data  = el contenido de la API (objeto grande)
        // response.data.data = el array con todos los gifs

        id: gif.id, 
        // 🔹 El identificador único del GIF (sirve por ejemplo para React key o identificarlo).

        title: gif.title, 
        // 🔹 El título o nombre del GIF.

        url: gif.images.original.url, 
        // 🔹 La dirección (URL) directa donde está la imagen del GIF.
        //    Esta es la que luego usare para mostrar el GIF en pantalla con <img src={url} />.

        width: Number(gif.images.original.width),
        height: Number(gif.images.original.height),
        // 🔹 Convertimos a número el ancho y alto del GIF.
        //    Giphy los manda como texto ("480"), pero los cambiamos a número (480) para poder usarlos mejor.
    }));
};
