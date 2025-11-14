interface CustomHeaderProps {
    title: string;
    description?: string;
}

export const CustomHeader = ({ title, description }: CustomHeaderProps) => {
    // 👉 Las llaves { title, description } sirven para "desestructurar" las props.
    //    Es decir, en lugar de escribir props.title y props.description,
    //    las sacamos directamente de las props con ese nombre.

    return (
        <div className="content-center">
            <h1>{title}</h1>
            {description && <p>{description}</p>}
            {/* "si existe description, entonces muestra el <p>"
                El operador && funciona así:
                - Si la parte izquierda (description) es "falsy" (vacía, undefined, etc), NO muestra nada.
                - Si es "truthy" (tiene valor), se ejecuta la parte derecha (<p>...</p>)
                
                En resumen: muestra el párrafo solo si hay descripción. */}
        </div>
    );
};
