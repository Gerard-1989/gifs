// 🔹 Importamos el tipo "FC" (Function Component) desde React. Sirve para indicar que este componente es una función que devuelve JSX.
import type { FC } from "react";

interface PreviousSearchesProps {
    searches: string[]; //  - "searches" es un array de strings de busquedas previas (["bola de drac z"]) 

    onLabelClick: (term: string) => void; // función que viene del padre para manejar el clic en una búsqueda anterior.
}

//    - El "<PreviousSearchesProps>" indica qué tipo de props acepta.
//    - Esto ayuda a TypeScript a validar las props y dar autocompletado.
export const PreviousSearches: FC<PreviousSearchesProps> = ({ searches, onLabelClick, }) => {
    return (
        <div className="previous-searches">
            <h2>Busquedas previas</h2>
            <ul className="previous-searches-list">
                {searches.map((searchTerm) => (
                    // 🔹 Recorremos el array de "searches" con map() y mostramos cada término

                    <li
                        key={searchTerm}
                        onClick={() => onLabelClick(searchTerm)} 
                        // Esa función llama a onLabelClick, que en realidad es handleTermClicked del padre. Le pasa el valor de searchTerm, que es el texto de esa búsqueda.
                    >
                        {searchTerm} {/* Muestra el texto de la búsqueda actual en pantalla. ( en este caso "bola de drac z" )*/}
                    </li>
                ))}
            </ul>
        </div>
    );
};

/*
searches → el array completo (["bola de drac z")

searchTerm → cada palabra o frase del array en una vuelta del map()
*/
