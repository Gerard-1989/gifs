import { useEffect, useState, type KeyboardEvent } from "react";

interface SearchBarProps {
    placeholder: string;
    alBuscar: (consultaBarraDeBusqueda: string) => void; // función que viene del padre (GifsApp)
    // 🔹 Función que se ejecuta cuando el usuario hace clic en el boton "Buscar".
    // 🔹 Esa función recibirá el texto que el usuario haya escrito en la barra de búsqueda del Gif (input).
}

export const SearchBar = ({ placeholder = "Buscar", alBuscar, }: SearchBarProps) => {
    // Si no se recibe ningún placeholder, usará por defecto "Buscar".  Así siempre muestra algo aunque el componente se use sin pasar la prop.

    // 🔹 Aquí guardamos lo que el usuario escribe en el input.
    const [query, setquery] = useState("");

    useEffect(() => {
        // 🔹 setTimeout crea un temporizador que ejecuta algo después de un tiempo
        const timeOutId = setTimeout(() => {
            alBuscar(query);
            // 🔹 Aquí llamamos a la función de búsqueda del padre ("alBuscar")
            // 🔹 "query" es el texto actual que escribió el usuario en el input
        }, 800);

        // 🔹 El return dentro del useEffect se llama función de limpieza
        return () => {
            clearTimeout(timeOutId);
            // 🔹 Detiene (cancela) un temporizador que habíamos creado con setTimeout antes de que se ejecute.
            // 🔹 "timeOutId" es el identificador que devuelve setTimeout para poder cancelarlo
        };
    }, [query, alBuscar]);
    // 🔹 Estas son las dependencias del useEffect.
    // 🔹 React "vigila" estas variables: si cambian, ejecuta el efecto otra vez.
    // 🔹 Así nos aseguramos de que siempre se use el texto más reciente del input.
    // 🔹 Sin estas dependencias, React podría usar un valor viejo o ejecutar el efecto en momentos incorrectos.

    // 🔹 Función que se ejecuta al presionar el botón de buscar
    const manejarBusqueda = () => {
        alBuscar(query);
        // 🔹 Llama a la función del padre (alBuscar) y le pasa lo que el usuario escribió.
        // 🔹 Le pasa el valor actual del input (guardado en la variable de useState "query" que es lo q el usuario escribio)
    };

    const manejarKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        // 🔹 "e" es el evento que ocurre cuando el usuario pulsa una tecla en el input

        // 🔹 "KeyboardEvent<HTMLInputElement>" significa:
        //     - Es un evento de teclado (KeyboardEvent)
        //     - Ocurre dentro de un <input> de HTML (HTMLInputElement)
        // 🔹 Esto permite que TypeScript sepa que e.key existe y que e.target.value es un string
        if (e.key === "Enter") {
            // 🔹 "e.key" contiene la tecla que el usuario pulsó
            // 🔹 Si es "Enter", ejecutamos la función de búsqueda
            // 🔹 Esto permite que el usuario haga la búsqueda pulsando Enter en vez de solo el botón
            manejarBusqueda();
        }
    };

    return (
        <div className="search-container">
            <input
                type="text"
                placeholder={placeholder}
                value={query}
                // 🔹 "value" enlaza el contenido del input con la variable de useState "query".
                // 🔹 En otras palabras: no es solo texto que aparece, sino que lo guardamos en una variable para poder usarlo.

                onChange={(e) => setquery(e.target.value)}
                // 🔹 "onChange" se ejecuta cada vez que el usuario escribe o borra algo.
                // 🔹 "e.target.value" guarda el texto que el usuario haya escrito en el input.
                // 🔹 Lo guardamos con setQuery para que la variable "query" tenga el mismo texto que el input.

                onKeyDown={manejarKeyDown}
                // onKeyDown =  Detecta cuando el usuario presiona cualquier tecla dentro del input
                // 🔹 Cada vez que se presiona una tecla en el input, se llama a manejarKeyDown
                // 🔹 Dentro de manejarKeyDown, solo hacemos algo si la tecla es "Enter"
            />
            <button
                onClick={manejarBusqueda}
                // 🔹 Cuando el usuario hace clic, se ejecuta "manejarBusqueda"
            >
                Buscar
            </button>
        </div>
    );
};
