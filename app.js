document.addEventListener('DOMContentLoaded', () => {
    const grid = document.querySelector('.game-board');
    const width = 10;
    let currentPosition = 4;

    // Los tetrominos
    const lTetromino = [
        [1, width + 1, width * 2 + 1, 2],
        [width, width + 1, width + 2, 2],
        [1, width + 1, width * 2 + 1, 2],
        [width, width + 1, width + 2, 2]
    ];
    const zTetromino = [
        [width, width + 1, 1, 2],
        [0, width, width + 1, width + 2],
        [width, width + 1, 1, 2],
        [0, width, width + 1, width + 2]
    ];
    const tTetromino = [
        [1, width, width + 1, width + 2],
        [1, width + 1, width + 2, width + 3],
        [1, width, width + 1, width + 2],
        [1, width + 1, width + 2, width + 3]
    ];
    const oTetromino = [
        [0, 1, width, width + 1],
        [0, 1, width, width + 1],
        [0, 1, width, width + 1],
        [0, 1, width, width + 1]
    ];
    const iTetromino = [
        [1, width + 1, width * 2 + 1, width * 3 + 1],
        [width, width + 1, width + 2, width + 3],
        [1, width + 1, width * 2 + 1, width * 3 + 1],
        [width, width + 1, width + 2, width + 3]
    ];
    const tetrominos = [lTetromino, zTetromino, tTetromino, oTetromino, iTetromino];

    // seleccionar una pieza y que gire al azar
    let random = Math.floor(Math.random() * tetrominos.length);
    let currentRotation = 0;
    let current = tetrominos[random][currentRotation];
    function draw() {
        current.forEach(index => {
            squares[currentPosition + index].classList.add('tetrimino');
        });
    }
    function undraw() {
        current.forEach(index => {
            squares[currentPosition + index].classList.remove('tetrimino');
        });
    }

    const gridCellsCount = 200;
    for (let i = 0; i < gridCellsCount; i++) {
        const cell = document.createElement('div');
        grid.appendChild(cell);
    }

    for (let i = 0; i < 10; i++) {
        const cell = document.createElement('div');
        cell.classList.add('taken');
        grid.appendChild(cell);
    }
    // Ahora que las celdas existen, las seleccionamos
    let squares = Array.from(grid.querySelectorAll('div'));

    draw(); // Dibuja la pieza inicial

    function freeze(){
        if(current.some(index => squares[currentPosition + index + width].classList.contains('taken'))){
        // 1. Convierte la pieza actual en bloques 'taken' para que se quede fija
        current.forEach(index => squares[currentPosition + index].classList.add('taken'));
        // 2. Ahora, crea la siguiente pieza en la parte superior
        random = Math.floor(Math.random() * tetrominos.length);
        current = tetrominos[random][currentRotation];
        currentPosition = 4;
        draw();
    }
  }
    function moveDown() {
        undraw();
        currentPosition += width;
        draw();
        freeze();
    }
    let timerId = setInterval(moveDown, 1000);

    // Funciones para mover el tetrominó
    function moveLeft() {
        undraw();
        const isAtLeftEdge = current.some(index => (currentPosition + index) % width === 0);
        if (!isAtLeftEdge) currentPosition -= 1;

        // Si al moverse choca con una pieza, regresa a su posición anterior
        if (current.some(index => squares[currentPosition + index].classList.contains('taken'))) {
            currentPosition += 1;
        }
        draw();
    }

    function moveRight() {
        undraw();
        const isAtRightEdge = current.some(index => (currentPosition + index) % width === width - 1);
        if (!isAtRightEdge) currentPosition += 1;

        // Si al moverse choca con una pieza, regresa a su posición anterior
        if (current.some(index => squares[currentPosition + index].classList.contains('taken'))) {
            currentPosition -= 1;
        }
        draw();
    }

    function rotate() {
        undraw();
        currentRotation++;
        if (currentRotation === current.length) { // Si llega al final de las rotaciones, vuelve a la primera
            currentRotation = 0;
        }
        current = tetrominos[random][currentRotation];
        draw();
    }

    // Asignar funciones a los keyCodes
    // Reemplaza la función 'control' que tenías
function control(e) {
    if (e.keyCode === 37) { // 37 es el código de la flecha izquierda
        moveLeft();
    } else if (e.keyCode === 38) { // 38 es el código de la flecha arriba
        rotate();
    } else if (e.keyCode === 39) { // 39 es el código de la flecha derecha
        moveRight();
    } else if (e.keyCode === 40) { // 40 es el código de la flecha abajo
        moveDown();
    }
}

document.addEventListener('keyup', control);

// Nueva función para mover a la izquierda
function moveLeft() {
    undraw(); // Borramos la pieza de su sitio actual

    // Comprobamos si la pieza está en el borde izquierdo
    const isAtLeftEdge = current.some(index => (currentPosition + index) % width === 0);

    // Si NO está en el borde, la movemos
    if (!isAtLeftEdge) {
        currentPosition -= 1; // Movemos la posición uno a la izquierda
    }

    // Comprobamos que no nos movamos encima de otra pieza ya fijada
    if (current.some(index => squares[currentPosition + index].classList.contains('taken'))) {
        currentPosition += 1; // Si chocamos, nos devolvemos a la derecha
    }

    draw(); // Volvemos a dibujar la pieza en su nueva posición
}
document.addEventListener('keydown', control);

    function moveRight() {
        undraw(); // Borramos la pieza de su sitio actual

        // Comprobamos si la pieza está en el borde derecho
        const isAtRightEdge = current.some(index => (currentPosition + index) % width === width - 1);

        // Si NO está en el borde, la movemos
        if (!isAtRightEdge) {
            currentPosition += 1; // Movemos la posición uno a la derecha
        }

        // Comprobamos que no nos movamos encima de otra pieza ya fijada
        if (current.some(index => squares[currentPosition + index].classList.contains('taken'))) {
            currentPosition -= 1; // Si chocamos, nos devolvemos a la izquierda
        }

        draw(); // Volvemos a dibujar la pieza en su nueva posición
    }

    document.addEventListener('keydown', control);
});