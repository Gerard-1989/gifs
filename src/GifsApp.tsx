import { useState } from "react";
import { GiftList } from "./gifs/components/GiftList";
import { PreviousSearches } from "./gifs/components/PreviousSearches";
import { CustomHeader } from "./shared/components/CustomHeader";
import { SearchBar } from "./shared/components/SearchBar";
import { getGifsByQuery } from "./gifs/actions/get-gifs-by-query-action";
import type { Gif } from "./gifs/interfaces/Gif.interface";

export const GifsApp = () => {
    
    const [previousTerms, setpreviousTerms] = useState<string[]>([]);

    const [gifsGiphy, setgifsGiphy] = useState<Gif[]>([])

    const handleTermClicked = (term: string) => {
        // 🔹 Esta función se ejecutará cuando el usuario haga clic sobre alguna búsqueda previa.
        // 🔹 Recibe como argumento "term" (el texto del término clicado, por ejemplo: "bola de drac z")
        // 🔹 Aquí simplemente lo mostramos en consola, pero más adelante podríamos usarlo
        //    para volver a buscar ese mismo gif automáticamente.
        console.log({ term });
    };

    const handleBarraDeBusqueda = async (consultaBarraDeBusqueda: string) => {
        // 🔹 "async" permite usar "await" dentro y esperar respuestas sin bloquear la app.
        // 🔹 Limpiamos espacios al inicio y al final (trim) y pasamos todo a minúsculas
        //    Esto ayuda a que las búsquedas sean consistentes y no haya duplicados por mayúsculas o espacios.
        consultaBarraDeBusqueda = consultaBarraDeBusqueda.trim().toLowerCase();

        // 🔹 Si el término está vacío después de limpiar espacios, no hacemos nada
        //    Por ejemplo, si el usuario solo escribió espacios o no escribió nada, no queremos agregarlo a previousTerms.
        if (consultaBarraDeBusqueda.length === 0) return;

        // 🔹 previousTerms.includes(...) revisa si ya existe ese término en las búsquedas anteriores
        // 🔹 Si ya existe, no hacemos nada. Esto evita duplicados en la lista
        if (previousTerms.includes(consultaBarraDeBusqueda)) return;

        // 🔹 setpreviousTerms = Actualizamos previousTerms poniendo el término nuevo primero y luego los anteriores
        // 🔹 [consultaBarraDeBusqueda, ...previousTerms] = término nuevo + los antiguos
        // 🔹 splice(0, 8) corta el array para que tenga como máximo 8 elementos
        // 🔹 Así siempre tenemos las últimas 8 búsquedas
        setpreviousTerms( [consultaBarraDeBusqueda, ...previousTerms].splice(0, 8));

        const gifs = await getGifsByQuery(consultaBarraDeBusqueda);
        // await llama a getGifsByQuery
        // le dice a JavaScript: “espera a que esta función termine (porque tarda un poco al pedir datos a internet) antes de seguir con el resto del código.”

        // pero además await espera a que esa búsqueda acabe (que lleguen los datos).
        // getGifsByQuery es la función que hace la búsqueda en la API.

        setgifsGiphy(gifs);
    };

    return (
        <>
            {/* Header */}
            <CustomHeader
                title="Buscador de Gif"
                description="Encuentra tu Gif preferido"
            />

            {/* Search */}
            <SearchBar
                placeholder="Busca el Gif que mas te guste"
                alBuscar={handleBarraDeBusqueda} // Le pasamos la función que se ejecutará al buscar
            />

            {/* Busquedas previas */}
            <PreviousSearches
                // Componente que muestra las búsquedas previas
                //  - searches" recibe el array que está guardado en la variable de estado previousTerms ['bola de drac z']).
                //  - "onLabelClick" le pasa la función que se ejecutará al hacer clic sobre los elementos de la lista de búsquedas previas.

                searches={previousTerms} // Le pasamos las búsquedas guardadas en previousTerms
                onLabelClick={handleTermClicked} // Le pasamos la función que se ejecutará al hacer clic en una búsqueda anterior
            />

            {/* Gifs */}
            <GiftList gifs={gifsGiphy} />
        </>
    );
};

/*
🔹 Padre (GifsApp)
   ↳ define handleTermClicked(term)
   ↳ pasa esa función al hijo como prop: onLabelClick={handleTermClicked}

🔹 Hijo (PreviousSearches)
   ↳ recibe onLabelClick
   ↳ cuando el usuario hace clic en un término, ejecuta:
      onLabelClick(searchTerm)

🔹 Resultado:
   handleTermClicked("bola de drac z") se ejecuta en el padre




    Usuario escribe -> input -> setquery(e.target.value) -> query
    Usuario hace clic o Enter -> manejarBusqueda() -> alBuscar(query) -> handleBarraDeBusqueda(consultaBarraDeBusqueda)

*/
