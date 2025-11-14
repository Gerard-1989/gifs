// 📦 Importamos axios, una librería para hacer peticiones HTTP (GET, POST...)
// Es lo que usamos para hablar con la API de Giphy.
import axios from "axios";

// ⚙️ Creamos una instancia "personalizada" de axios llamada giphyApi.
// Esto evita tener que repetir la URL base y la API key en cada petición.
export const giphyApi = axios.create({
    // 🌍 baseURL = la dirección principal de la API de Giphy
    // T0do lo que pidamos (por ejemplo "/search") se añadirá detrás de esta URL.
    baseURL: "https://api.giphy.com/v1/gifs",

    // 🔑 params = parámetros que se añadirán automáticamente a todas las peticiones
    // Así no tenemos que escribirlos cada vez.
    params: {
        lang: "es", // Idioma de los resultados 
        api_key: import.meta.env.VITE_GIPHY_API_KEY,
        // La API key se guarda en una variable de entorno (no visible en el código)
        // y se usa para identificarte frente a Giphy y poder hacer peticiones.
    },
});



/*

    giphyApi es como tener un teléfono ya configurado con el número de Giphy, 

    para que solo tengas que decirle qué quieres preguntar (por ejemplo, “dame gifs de gatos”).

    Sin él, tendrías que marcar todo el número y decirle quién eres cada vez 😅

*/
