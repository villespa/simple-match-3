let tableroGlobal = null;
let fichasObjetivoGlobal = null;

const colores = {
   0: 'rojas',
   1: 'azules', 
   2: 'verdes',
   3: 'amarillas',
   4: 'naranjas',
   5: 'moradas'
};

const configurarNiveles = () => [
  { nivel: 1, filas: 12, columnas: 10, tiposFicha: 3, movimientos: 25, objetivoTipo: 'puntos', objetivoPuntos: 800 },
  { nivel: 2, filas: 12, columnas: 10, tiposFicha: 4, movimientos: 22, objetivoTipo: 'puntos', objetivoPuntos: 1200 },
  { nivel: 3, filas: 12, columnas: 10, tiposFicha: 5, movimientos: 20, objetivoTipo: 'fichas', objetivoFichas: { 0: 10, 2: 8 } },
  { nivel: 4, filas: 12, columnas: 10, tiposFicha: 6, movimientos: 18, objetivoTipo: 'puntos', objetivoPuntos: 1800 },
  { nivel: 5, filas: 10, columnas: 8, tiposFicha: 3, movimientos: 20, objetivoTipo: 'fichas', objetivoFichas: { 1: 12, 2: 10 } },
  { nivel: 6, filas: 10, columnas: 8, tiposFicha: 4, movimientos: 18, objetivoTipo: 'puntos', objetivoPuntos: 1000 },
  { nivel: 7, filas: 10, columnas: 8, tiposFicha: 5, movimientos: 16, objetivoTipo: 'fichas', objetivoFichas: { 0: 8, 3: 6, 4: 5 } },
  { nivel: 8, filas: 10, columnas: 8, tiposFicha: 6, movimientos: 15, objetivoTipo: 'puntos', objetivoPuntos: 1400 },
  { nivel: 9, filas: 6, columnas: 6, tiposFicha: 3, movimientos: 15, objetivoTipo: 'fichas', objetivoFichas: { 0: 8, 1: 8 } },
  { nivel: 10, filas: 6, columnas: 6, tiposFicha: 4, movimientos: 14, objetivoTipo: 'puntos', objetivoPuntos: 800 },
  { nivel: 11, filas: 6, columnas: 6, tiposFicha: 5, movimientos: 12, objetivoTipo: 'fichas', objetivoFichas: { 2: 6, 4: 6 } },
  { nivel: 12, filas: 6, columnas: 6, tiposFicha: 6, movimientos: 10, objetivoTipo: 'puntos', objetivoPuntos: 1200 },
  { nivel: 13, filas: 12, columnas: 10, tiposFicha: 5, movimientos: 16, objetivoTipo: 'fichas', objetivoFichas: { 1: 15, 3: 12 } },
  { nivel: 14, filas: 10, columnas: 8, tiposFicha: 3, movimientos: 12, objetivoTipo: 'puntos', objetivoPuntos: 900 },
  { nivel: 15, filas: 6, columnas: 6, tiposFicha: 4, movimientos: 8, objetivoTipo: 'fichas', objetivoFichas: { 0: 5, 2: 5, 3: 5 } },
  { nivel: 16, filas: 12, columnas: 10, tiposFicha: 6, movimientos: 15, objetivoTipo: 'puntos', objetivoPuntos: 2000 }
];

const obtenerConfiguracionNivel = (numeroNivel) => {
  const niveles = configurarNiveles();
  return niveles.find(config => config.nivel === numeroNivel);
};

const crearTablero = (filas, columnas, tiposFicha = 4) => 
  Array.from({ length: filas }, () => 
      Array.from({ length: columnas }, () => Math.floor(Math.random() * tiposFicha))
);

const obtenerIdTablero = (filas, columnas) => {
  if (filas === 12 && columnas === 10) return 'tablero-10x12';
  if (filas === 10 && columnas === 8) return 'tablero-8x10';
  if (filas === 6 && columnas === 6) return 'tablero-6x6';
  return 'tablero-10x12'; // Por defecto
};

const mostrarTablero = (tablero, idTablero) => {
  const contenedor = document.getElementById(idTablero);
  
  contenedor.innerHTML = '';
  
  contenedor.style.position = 'relative';
  contenedor.style.display = 'block';
  contenedor.style.margin = '10px auto';
  contenedor.style.width = `${tablero[0].length * 37}px`;
  contenedor.style.height = `${tablero.length * 37}px`;
  contenedor.style.border = '2px solid #333';
  
  tablero.forEach((fila, i) => {
      fila.forEach((tipo, j) => {
          const ficha = document.createElement('div');
          ficha.className = `ficha tipo-${tipo}`;
          ficha.dataset.fila = i;
          ficha.dataset.columna = j;
          ficha.dataset.tipo = tipo;
          
          ficha.style.position = 'absolute';
          ficha.style.left = `${j * 37}px`;
          ficha.style.top = `${i * 37}px`;
          ficha.style.cursor = 'pointer';
          
          contenedor.appendChild(ficha);
      });
  });
  

  contenedor.onclick = (evento) => {
      if (evento.target.classList.contains('ficha')) {
          manejarClickFicha(evento);
      }
  };
  
  contenedor.classList.remove('tablero-oculto');
};

const manejarClickFicha = (evento) => {
    const ficha = evento.target;
    const fila = parseInt(ficha.dataset.fila);
    const columna = parseInt(ficha.dataset.columna);
    const tipo = parseInt(ficha.dataset.tipo);
    
    console.log(`Click en fila: ${fila}, columna: ${columna}, tipo: ${tipo}`);
    
    const grupo = encontrarGrupo(fila, columna, tipo, tableroGlobal);
    console.log(`El grupo tiene ${grupo.length} fichas:`, grupo);

    if (document.getElementById('movimientos-actuales').textContent === '0') {
      alert('No tienes movimientos restantes. Se vuleve al menú principal');
      volverMenu();
      return;
    }
    
    if (grupo.length >= 3) {
        eliminarFichas(grupo, tipo);
    }
};

const colindantes = (fila, columna, tablero) => {
    const vecinos = [];
    
    if (fila > 0) {
        vecinos.push([fila - 1, columna]);
    }
    
    if (fila < tablero.length - 1) {
        vecinos.push([fila + 1, columna]);
    }
    
    if (columna > 0) {
        vecinos.push([fila, columna - 1]);
    }
    
    if (columna < tablero[0].length - 1) {
        vecinos.push([fila, columna + 1]);
    }
    
    return vecinos;
};

const encontrarGrupo = (fila, columna, tipo, tablero, visitadas = new Set()) => {
    const clave = `${fila},${columna}`;
    
    if (visitadas.has(clave)) return [];
    if (tablero[fila][columna] !== tipo) return [];
    
    visitadas.add(clave);
    let grupo = [[fila, columna]];
    
    const vecinos = colindantes(fila, columna, tablero);
    vecinos.forEach(([f, c]) => {
        const grupoVecino = encontrarGrupo(f, c, tipo, tablero, visitadas);
        grupo = grupo.concat(grupoVecino);
    });
    
    return grupo;
};

const eliminarFichas = (grupo, tipo) => {
  console.log(`Eliminando grupo de tipo ${tipo} de ${grupo.length} fichas:`, grupo);
  
  grupo.forEach(([fila, columna]) => {
    tableroGlobal[fila][columna] = null;
  });
  
  tableroGlobal = aplicarGravedad(tableroGlobal);
  tableroGlobal = rellenarEspaciosVacios(tableroGlobal, 4);
  
  const nivelActual = parseInt(document.getElementById('nivel-actual').textContent);
  const config = obtenerConfiguracionNivel(nivelActual);
  const idTablero = obtenerIdTablero(config.filas, config.columnas);

  const puntos = grupo.length * 10 * Math.round(Math.sqrt(grupo.length)); 
  const puntosActuales = parseInt(document.getElementById('puntos-actuales').textContent);
  document.getElementById('puntos-actuales').textContent = puntosActuales + puntos;
  
  
  document.getElementById('movimientos-actuales').textContent = parseInt(document.getElementById('movimientos-actuales').textContent) - 1;
  if (document.getElementById('movimientos-actuales').textContent === '0') {
    alert('no te quedan moviemientos!');
  }

  objetivoFichas = config.objetivoFichas;
  if (config.objetivoTipo === 'fichas' && fichasObjetivoGlobal == null) {
    fichasObjetivoGlobal = config.objetivoFichas;
  }

  if (config.objetivoTipo === 'fichas') {

    if (fichasObjetivoGlobal[tipo]) {
      fichasObjetivoGlobal[tipo] = fichasObjetivoGlobal[tipo] - grupo.length;
      if (fichasObjetivoGlobal[tipo] < 0) {
        fichasObjetivoGlobal[tipo] = 0;
      }
    }
    
    const victoria = Object.keys(fichasObjetivoGlobal).every((tipo) => fichasObjetivoGlobal[tipo] <= 0);

    if (victoria) {
      alert(`Felicidades! Has completado el nivel ${config.nivel} con ${puntosActuales} puntos.`);
      volverMenu();
      return;
    }

  const progreso = Object.keys(fichasObjetivoGlobal)
    .map(tipo => `${colores[tipo]}: ${fichasObjetivoGlobal[tipo]}`)
    .join(', ');
  
  document.getElementById('puntaje-objetivo').textContent = progreso;
  
  }

  const valido = verificarJugadasDisponibles(tableroGlobal);
  while (!valido) {
    console.log('No hay jugadas, aplicando shuffle...');
    tableroGlobal = shuffleTablero(tableroGlobal);
    
    //verificar si después del shuffle hay jugadas
    const validoDespuesShuffle = verificarJugadasDisponibles(tableroGlobal);
    if (!validoDespuesShuffle) {
      alert('No se pudieron crear jugadas válidas. Volviendo al menú.');
      volverMenu();
      return;
    }

    

  };

  if (puntosActuales >= config.objetivoPuntos) {
    alert(`¡Felicidades! Has completado el nivel ${config.nivel} con ${puntosActuales} puntos.`);
    volverMenu();
    return;
  }
    

  mostrarTablero(tableroGlobal, idTablero);
};

const shuffleTablero = (tablero) => {
  return tablero.map(fila => [...fila])
    .map((fila, i) => 
      fila.map((celda, j) => {
        const randomFila = Math.floor(Math.random() * tablero.length);
        const randomColumna = Math.floor(Math.random() * tablero[0].length);
        return tablero[randomFila][randomColumna];
      })
    );
};

const verificarJugadasDisponibles = (tablero) => {
  const mapa = tablero.map(fila => [...fila]);
  let hayJugadas = false;
  
  mapa.forEach((fila, i) => {
    if (!hayJugadas) { 
      fila.forEach((celda, j) => {
        if (!hayJugadas && celda !== null) {
          const grupo = encontrarGrupo(i, j, celda, mapa);
          if (grupo.length >= 3) {
            console.log(`Jugadas encontradas en fila ${i}, columna ${j}:`, grupo);
            hayJugadas = true;
          }
        }
      });
    }
  });
  
  return hayJugadas;
};


const rellenarEspaciosVacios = (tablero, tiposFicha = 4) => {
  const resultado = tablero.map(fila => [...fila]);
  
  resultado.forEach((fila, i) => {
    fila.forEach((celda, j) => {
      if (celda === null) {
        resultado[i][j] = Math.floor(Math.random() * tiposFicha);
      }
    });
  });
  
  return resultado;
};

const aplicarGravedad = (tablero) => {
  const resultado = Array.from({ length: tablero.length }, () => Array(tablero[0].length).fill(null));
  
  tablero[0].forEach((_, j) => {
      const fichas = tablero.map(fila => fila[j]).filter(f => f !== null);
      fichas.forEach((ficha, i) => {
          resultado[tablero.length - fichas.length + i][j] = ficha;
      });
  });
  
  return resultado;
};

const iniciarNivel = (numeroNivel) => {
  fichasObjetivoGlobal = null; 
  const config = obtenerConfiguracionNivel(numeroNivel);
  if (!config) {
    console.error('Configuración no encontrada para nivel:', numeroNivel);
    return;
  }
  
  console.log('Iniciando nivel:', numeroNivel, 'Config:', config);
  
  document.getElementById('niveles').style.display = 'none';
  document.getElementById('encabezado').style.display = 'none';
  document.getElementById('juego').classList.remove('oculto');
  
  const tableros = ['tablero-10x12', 'tablero-8x10', 'tablero-6x6'];
  tableros.forEach(id => {
      const contenedor = document.getElementById(id);
      if (contenedor) {
          contenedor.innerHTML = '';
          contenedor.style.display = 'none';
          contenedor.classList.add('tablero-oculto');
      }
  });
  
  tableroGlobal = crearTablero(config.filas, config.columnas, config.tiposFicha);
  
  const idTablero = obtenerIdTablero(config.filas, config.columnas);
  console.log('Usando contenedor:', idTablero);
  
  mostrarTablero(tableroGlobal, idTablero);
  
  //actualizar información del nivel
  document.getElementById('nivel-actual').textContent = config.nivel;
  document.getElementById('movimientos-actuales').textContent = config.movimientos;
  document.getElementById('puntos-actuales').textContent = '0';
  if (config.objetivoTipo === 'puntos') {
    document.getElementById('puntaje-objetivo').textContent = config.objetivoPuntos;
  } else {
    fichasObjetivoGlobal = { ...config.objetivoFichas };
    
    const progreso = Object.keys(fichasObjetivoGlobal)
      .map(tipo => `${colores[tipo]}: ${fichasObjetivoGlobal[tipo]}`)
      .join(', ');
    
    document.getElementById('puntaje-objetivo').textContent = progreso;
    }
};

const volverMenu = () => {
    fichasObjetivoGlobal = null;
    document.getElementById('niveles').style.display = 'grid';
    document.getElementById('encabezado').style.display = 'block';
    document.getElementById('juego').classList.add('oculto');
};

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM cargado');
    
    // Agregar listeners a TODOS los botones de nivel
    const botones = document.querySelectorAll('.boton-nivel');
    console.log('Botones encontrados:', botones.length);
    
    botones.forEach(boton => {
        const nivel = parseInt(boton.dataset.nivel);
        boton.addEventListener('click', () => {
            console.log('Click en nivel:', nivel);
            iniciarNivel(nivel);
        });
    });
    
    const botonVolver = document.getElementById('boton-volver');
    if (botonVolver) {
        botonVolver.addEventListener('click', volverMenu);
    }
});