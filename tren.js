/*
  Autor: Amos Heli Olguin Quiroz
*/

function moveTrain(board, trainPos, direction) {

  // Se obtienen las dimensiones del tablero
  const rows = board.length;        // Número total de filas
  const cols = board[0].length;     // Número total de columnas

  // Se toma la posición actual de la cabeza del tren
  let [headRow, headCol] = trainPos[0];

  // Según la dirección indicada, se actualizan las coordenadas de la cabeza
  switch (direction) {
    case 'L':
      headCol -= 1;  // Se mueve una columna hacia la izquierda
      break;
    case 'R':
      headCol += 1;  // Se mueve una columna hacia la derecha
      break;
    case 'U':
      headRow -= 1;  // Se mueve una fila hacia arriba
      break;
    case 'D':
      headRow += 1;  // Se mueve una fila hacia abajo
      break;
  }

  // Nueva posición de la cabeza del tren después del movimiento
  const newHead = [headRow, headCol];

  // Verifica si la nueva posición está fuera de los límites del tablero
  // Si está fuera, se considera un choque ("crash")
  if (headRow < 0 || headRow >= rows || headCol < 0 || headCol >= cols) {
    return 'crash';
  }

  // Recorre todas las posiciones actuales del tren para comprobar
  // si la nueva cabeza coincide con alguna parte del cuerpo
  for (let i = 0; i < trainPos.length; i++) {
    const [row, col] = trainPos[i];
    if (row === headRow && col === headCol) {
      return 'crash';  // Choque con el propio cuerpo
    }
  }

  // Si la celda a la que se mueve contiene una fuente de energía (*),
  // el tren recoge el "fuel" y se devuelve ese resultado
  if (board[headRow][headCol] === '*') {
    return 'fuel';
  }

  // Si el tren no choca ni recoge energía, simplemente se mueve sin consecuencias
  return 'none';
}

/* ===== Ejemplo de uso del programa ===== */

// Se define el tablero donde se moverá el tren
const board = [
  [' ', ' ', '*', ' '],
  [' ', '#', '#', ' '],
  [' ', ' ', ' ', ' ']
];

// Posiciones actuales del tren, donde el primer elemento es la cabeza
const trainPos = [
  [1, 2],
  [1, 1]
];

// Se prueban diferentes movimientos y se muestra el resultado en consola
console.log(moveTrain(board, trainPos, 'U')); // Debería devolver 'fuel'
console.log(moveTrain(board, trainPos, 'L')); // Debería devolver 'none'
console.log(moveTrain(board, trainPos, 'R')); // Debería devolver 'crash'
