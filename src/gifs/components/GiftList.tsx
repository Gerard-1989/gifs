import type { Gif } from "../../mock-data/gif.mock";


interface GiftListProps {
    gifs: Gif[];
}

export const GiftList = ({ gifs }: GiftListProps) => {
    return (
        <div className="gifs-container">

            {/* 🔹 Recorremos el array "gifs" y devolvemos un div por cada gif */}
            {gifs.map((gif) => (

                // Cada elemento necesita una key única (React lo usa para identificar elementos)
                <div key={gif.id} className="gif-card">

                    {/* 🔹 Mostramos la imagen del gif */}
                    <img src={gif.url} alt={gif.title} />

                    {/* 🔹 Mostramos el título del gif */}
                    <h3>{gif.title}</h3>

                    {/* 🔹 Mostramos las dimensiones y el peso (aquí el peso está escrito fijo como ejemplo) */}
                    <p>
                        {gif.width}x{gif.height} (1.5MB){" "}
                        {/*En JSX, las llaves sirven para meter JavaScript dentro del HTML. */}
                        {/* 🔹 Mostramos el ancho del gif */}
                        {/* 🔹 Ponemos una “x” solo como texto separador, no hace nada especial */}
                        {/* 🔹 Mostramos la altura del gif */}
                        {/* 🔹 (1.5MB) es texto literal, no viene del objeto, se muestra tal cual */}
                    </p>
                </div>
            ))}
        </div>
    );
};
