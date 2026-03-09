import { useState } from "react";

function Botao () {
    const [ contador, setContador ] = useState(0)
    return(

    <>
        <p>Valor: {contador}</p>
        <button onClick={() => setContador(contador + 1)}> aumentar</button>
        <button onClick={() => setContador(contador - 1)}> diminuir</button>
        <button onClick={() => setContador(0)}>zerar</button>
    </>
    )
}

export default Botao;