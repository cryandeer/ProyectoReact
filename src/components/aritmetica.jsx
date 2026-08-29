import React from 'react';

const Aritmetica = ({ n1, n2, opcion = 'S' }) => {
  const N1 = parseFloat(n1)
  const N2 = parseFloat(n2)
  let resultado = 0
  let mensaje = 'Operacion no válida'

  if (opcion === "R") {
    const RESTA = N1 - N2;
    return <h3>La resta de {n1} - {n2} = {RESTA}</h3>
  }

  const SUMA = N1 + N2;
  return <h3>La suma de {n1} + {n2} = {SUMA}</h3>
}

export default Aritmetica