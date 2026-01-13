import datos from "../data/datos"

const Listado = () => {
    return(
        <div>
            <h1>Listado de Personas</h1>
            <ul>
                {datos.map(persona=>(
                    <li key={persona.id}> {persona.nombre} - {persona.edad}</li>
                ))}
            </ul>
        </div>
    )
}

export default Listado