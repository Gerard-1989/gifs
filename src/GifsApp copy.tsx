import { useState } from "react";
import { GiftList } from "./gifs/components/GiftList";
import { PreviousSearches } from "./gifs/components/PreviousSearches";
import { CustomHeader } from "./shared/components/CustomHeader";
import { SearchBar } from "./shared/components/SearchBar";
import { getGifsByQuery } from "./gifs/actions/get-gifs-by-query-action";
import type { Gif } from "./gifs/interfaces/Gif.interface";

export const GifsApp = () => {
    // 📌 Guarda las últimas búsquedas. <string[]> = array de texto
    //    Este valor se muestra en <PreviousSearches />
    const [previousTerms, setpreviousTerms] = useState<string[]>([]);

    // 📌 Guarda los resultados (gifs) de la API. <Gif[]> = array de objetos tipo Gif
    //    Este valor se usa en <GiftList />
    const [gifsGiphy, setgifsGiphy] = useState<Gif[]>([]);

    // 🧩 Se ejecuta al hacer clic en una búsqueda previa desde <PreviousSearches />
    const handleTermClicked = (term: string) => {
        console.log({ term });
        // (más adelante podría reutilizar este "term" para buscar automáticamente)
    };

    // 🧩 Se ejecuta al buscar algo nuevo desde <SearchBar />
    const handleBarraDeBusqueda = async (consultaBarraDeBusqueda: string) => {
        consultaBarraDeBusqueda = consultaBarraDeBusqueda.trim().toLowerCase();

        if (consultaBarraDeBusqueda.length === 0) return;
        if (previousTerms.includes(consultaBarraDeBusqueda)) return;

        // 🔗 Guarda la búsqueda nueva arriba del todo y limita a 8 elementos
        setpreviousTerms([consultaBarraDeBusqueda, ...previousTerms].splice(0, 8));

        // 🔗 Llama a la función que pide los gifs a la API de Giphy
        const gifs = await getGifsByQuery(consultaBarraDeBusqueda);

        // 🔗 Actualiza el estado que luego usa <GiftList /> para renderizar
        setgifsGiphy(gifs);
    };

    return (
        <>
            {/* Cabecera superior */}
            <CustomHeader
                title="Buscador de Gif"
                description="Encuentra tu Gif perfecto"
            />

            {/* 🔗 Pasa la función que manejará la búsqueda */}
            <SearchBar
                placeholder="Busca el Gif que más te guste"
                alBuscar={handleBarraDeBusqueda}
            />

            {/* 🔗 Muestra las búsquedas guardadas y escucha clics */}
            <PreviousSearches
                searches={previousTerms}
                onLabelClick={handleTermClicked}
            />

            {/* 🔗 Muestra los resultados obtenidos de la API */}
            <GiftList gifs={gifsGiphy} />
        </>
    );
};


/*


        🟦 1. GifsApp (componente principal)
        │
        │  📦 Estados:
        │   ├── previousTerms  → guarda las búsquedas anteriores
        │   └── gifsGiphy      → guarda los gifs obtenidos
        │
        │  📡 Funciones:
        │   ├── handleBarraDeBusqueda() → se ejecuta al buscar algo
        │   └── handleTermClicked()     → se ejecuta al clicar una búsqueda previa
        │
        │
        ├──▶ <CustomHeader /> 
        │     (solo muestra el título y descripción)
        │
        │
        ├──▶ <SearchBar alBuscar={handleBarraDeBusqueda} />
        │     🔹 El usuario escribe un texto y pulsa Enter o Buscar
        │     🔹 Llama a handleBarraDeBusqueda(consulta)
        │
        │           ▼
        │    ┌──────────────────────────────────────────────┐
        │    │ handleBarraDeBusqueda()                      │
        │    │   - Limpia el texto                          │
        │    │   - Actualiza previousTerms                  │
        │    │   - Llama a getGifsByQuery()                 │
        │    └──────────────────────────────────────────────┘
        │           │
        │           ▼
        │    📩 getGifsByQuery(consulta)
        │       🔹 Se comunica con la API de Giphy
        │       🔹 Usa giphyApi (axios preconfigurado)
        │       🔹 Devuelve un array de objetos Gif
        │           (id, title, url, width, height)
        │
        │           ▼
        │    setgifsGiphy(gifs)
        │       🔹 Guarda los resultados en el estado gifsGiphy
        │
        │
        ├──▶ <PreviousSearches 
        │        searches={previousTerms}
        │        onLabelClick={handleTermClicked} />
        │     🔹 Muestra la lista de búsquedas guardadas
        │     🔹 Al hacer clic → llama a handleTermClicked(term)
        │
        │
        └──▶ <GiftList gifs={gifsGiphy} />
            🔹 Muestra los GIFs devueltos por la API
            🔹 Usa cada gif.url para mostrarlos con <img src=... />




*/
