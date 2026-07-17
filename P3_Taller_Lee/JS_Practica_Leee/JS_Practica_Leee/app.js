const estudiantes = [];

document.getElementById("btnEvaluar").addEventListener("click", evaluarEstudiante);
document.getElementById("btnLimpiar").addEventListener("click", limpiarFormulario);
document.getElementById("btnListarEstudiantes").addEventListener("click", mostrarListaEstudiantes);
document.getElementById("btnRanking").addEventListener("click", mostrarRanking);
document.getElementById("btnBuscar").addEventListener("click", buscarEstudiante);

function evaluarEstudiante() {

  const nombre = document.getElementById("nombre").value.trim();
  const carrera = document.getElementById("carrera").value;
  const nota1 = parseFloat(document.getElementById("nota1").value);
  const nota2 = parseFloat(document.getElementById("nota2").value);
  const nota3 = parseFloat(document.getElementById("nota3").value);
  const nota4 = parseFloat(document.getElementById("nota4").value);

  if (nombre === "" || carrera === "" || isNaN(nota1) || isNaN(nota2) || isNaN(nota3) || isNaN(nota4)) {
    mostrarError("Por favor, complete todos los campos correctamente.", "warning");
    return;
  }

  const notas = [nota1, nota2, nota3, nota4];

  if (existeNotaInvalida(notas)) {
    mostrarError("Por favor, ingrese notas válidas entre 0 y 20.", "warning");
    return;
  }

  if (!validarLongitudNombre(nombre)) {
    mostrarError("El nombre debe tener entre 4 y 50 caracteres.", "warning");
    return;
  }

  if (existeNombreRepetido(nombre)) {
    mostrarError("Ya existe un estudiante registrado con ese nombre.", "warning");
    return;
  }

  // Cálculos base
  const promedio = calcularPromedio(notas);
  const estado = clasificarEstado(promedio);

  // Actividad 6: promedio especial sin la nota más baja
  const promedioEspecial = calcularPromedioEspecial(notas);

  // Actividad 7: nota mayor y menor
  const notaMayor = obtenerNotaMayor(notas);
  const notaMenor = obtenerNotaMenor(notas);

  // Actividad 10: rendimiento académico
  const rendimiento = clasificarRendimiento(promedio);

  // Actividad 9: recomendación
  const recomendacion = generarRecomendacion(promedio);

  // Actividad 20: objeto final completo
  const estudiante = {
    nombre,
    carrera,
    notas,
    promedio,
    promedioEspecial,
    notaMayor,
    notaMenor,
    estado,
    rendimiento,
    beca: calcularBeca({ carrera, promedio }),
    recomendacion
  };

  estudiantes.push(estudiante);

  mostrarResultado();
  mostrarResultadoBeca(estudiante);
  mostrarDetalle(estudiante);
  mostrarJSON();
  actualizarResumenCurso();

  console.table(estudiante);
}

// ===== Validaciones =====
function existeNotaInvalida(notas) {
  for (const nota of notas) {
    if (Number.isNaN(nota) || nota < 0 || nota > 20) {
      return true;
    }
  }
  return false;
}

function validarLongitudNombre(nombre) {
  const numCaracteres = nombre.length;
  return numCaracteres >= 4 && numCaracteres <= 50;
}

// Actividad 12
function existeNombreRepetido(nombre) {
  return estudiantes.some(est => est.nombre.toLowerCase() === nombre.toLowerCase());
}

// ===== Cálculos académicos =====
function calcularPromedio(notas) {
  let suma = 0;
  for (const nota of notas) {
    suma += nota;
  }
  return suma / notas.length;
}

// Actividad 6
function calcularPromedioEspecial(notas) {
  const notaMinima = Math.min(...notas);
  const indiceMinima = notas.indexOf(notaMinima);
  const notasSinMinima = notas.filter((_, i) => i !== indiceMinima);
  const suma = notasSinMinima.reduce((acumulado, nota) => acumulado + nota, 0);
  return suma / notasSinMinima.length;
}

// Actividad 7
function obtenerNotaMayor(notas) {
  return Math.max(...notas);
}

function obtenerNotaMenor(notas) {
  return Math.min(...notas);
}

// Actividad 8
function contarNotasPorEstado(notas) {
  let aprobadas = 0;
  let recuperacion = 0;
  let reprobadas = 0;

  for (const nota of notas) {
    if (nota >= 14) {
      aprobadas++;
    } else if (nota >= 10) {
      recuperacion++;
    } else {
      reprobadas++;
    }
  }

  return { aprobadas, recuperacion, reprobadas };
}

function clasificarEstado(promedio) {
  if (promedio >= 14) {
    return "Aprobado";
  } else if (promedio >= 10) {
    return "Recuperacion";
  } else {
    return "Reprobado";
  }
}

// Actividad 10
function clasificarRendimiento(promedio) {
  if (promedio >= 18) {
    return "Alto";
  } else if (promedio >= 14) {
    return "Medio";
  } else if (promedio >= 10) {
    return "Básico";
  } else {
    return "Bajo";
  }
}

// Actividad 9
function generarRecomendacion(promedio) {
  if (promedio >= 18) {
    return "Mantener el desempeño y apoyar a compañeros.";
  } else if (promedio >= 14) {
    return "Reforzar temas específicos.";
  } else if (promedio >= 10) {
    return "Asistir a tutorías y practicar ejercicios.";
  } else {
    return "Repetir contenidos base y solicitar acompañamiento.";
  }
}

// Actividad 4
function calcularBeca(estudiante) {
  let beca = 0;

  if (estudiante.carrera === "TI" && estudiante.promedio > 18) {
    beca = 100;
  } else if (estudiante.carrera === "Software" && estudiante.promedio > 17) {
    beca = 80;
  } else if (estudiante.carrera === "Sistemas" && estudiante.promedio > 16) {
    beca = 60;
  }

  return beca;
}

// Actividad 5
function colorBeca(beca) {
  switch (beca) {
    case 100:
      return "success";
    case 80:
      return "primary";
    case 60:
      return "warning";
    default:
      return "secondary";
  }
}

function mensajeBeca(estudiante) {
  if (estudiante.beca === 0) {
    return "No has alcanzado el promedio necesario para obtener una beca.";
  }
  return `¡Felicidades ${estudiante.nombre}! Has obtenido una beca del ${estudiante.beca}% por tu desempeño académico.`;
}

// ===== Visualización del estudiante evaluado =====
function mostrarError(mensaje, tipo) {
  const resultado = document.getElementById("resultado");
  resultado.classList.remove("d-none");
  resultado.className = `alert alert-${tipo} mt-4`;
  resultado.textContent = mensaje;
}

// Lista acumulada de todos los estudiantes evaluados en esta sesión
function mostrarResultado() {
  const resultado = document.getElementById("resultado");
  resultado.classList.remove("d-none");
  resultado.className = "alert alert-light mt-4";
  resultado.innerHTML = estudiantes
    .map(est => `${est.nombre} obtiene ${est.promedio.toFixed(2)}/20 (${est.estado})`)
    .join("<br>");
}

// Actividad 4 y 5
function mostrarResultadoBeca(estudiante) {
  const resultadoBeca = document.getElementById("resultadoBeca");
  resultadoBeca.classList.remove("d-none");
  resultadoBeca.className = `alert alert-${colorBeca(estudiante.beca)} mt-4`;
  resultadoBeca.textContent = mensajeBeca(estudiante);
}

// Actividades 6, 7, 8, 9, 10
function mostrarDetalle(estudiante) {
  const resultadoDetalle = document.getElementById("resultadoDetalle");
  resultadoDetalle.classList.remove("d-none");

  const conteo = contarNotasPorEstado(estudiante.notas);

  resultadoDetalle.innerHTML = `
    La nota máxima es: ${estudiante.notaMayor} y la nota mínima es: ${estudiante.notaMenor}.<br>
    Promedio especial (sin la nota más baja): ${estudiante.promedioEspecial.toFixed(2)}.<br>
    Notas aprobadas: ${conteo.aprobadas}, en recuperación: ${conteo.recuperacion}, reprobadas: ${conteo.reprobadas}.<br>
    Rendimiento académico: ${estudiante.rendimiento}.<br>
    Recomendación: ${estudiante.recomendacion}
  `;
}

function mostrarJSON() {
  const salida = document.getElementById("salidaJSON");
  salida.classList.remove("d-none");
  salida.textContent = JSON.stringify(estudiantes, null, 2);
}

// ===== Historial del curso =====

// Actividad 13
function mostrarListaEstudiantes() {
  const tabla = document.getElementById("tablaEstudiantes");
  const cuerpo = document.getElementById("cuerpoTablaEstudiantes");
  tabla.classList.remove("d-none");
  cuerpo.innerHTML = "";

  for (const est of estudiantes) {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${est.nombre}</td>
      <td>${est.carrera}</td>
      <td>${est.promedio.toFixed(2)}</td>
      <td>${est.estado}</td>
      <td>${est.rendimiento}</td>
      <td>${est.beca > 0 ? est.beca + "%" : "Sin beca"}</td>
    `;
    cuerpo.appendChild(fila);
  }
}

// Actividad 18
function mostrarRanking() {
  const ranking = [...estudiantes].sort((a, b) => b.promedio - a.promedio);
  const tabla = document.getElementById("tablaEstudiantes");
  const cuerpo = document.getElementById("cuerpoTablaEstudiantes");
  tabla.classList.remove("d-none");
  cuerpo.innerHTML = "";

  ranking.forEach((est, index) => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${index + 1}. ${est.nombre}</td>
      <td>${est.carrera}</td>
      <td>${est.promedio.toFixed(2)}</td>
      <td>${est.estado}</td>
      <td>${est.rendimiento}</td>
      <td>${est.beca > 0 ? est.beca + "%" : "Sin beca"}</td>
    `;
    cuerpo.appendChild(fila);
  });
}

// Actividad 17
function buscarEstudiante() {
  const nombreBuscado = document.getElementById("txtBuscar").value.trim().toLowerCase();
  const resultadoBusqueda = document.getElementById("resultadoBusqueda");
  resultadoBusqueda.classList.remove("d-none");

  if (nombreBuscado === "") {
    resultadoBusqueda.className = "alert alert-warning mt-2";
    resultadoBusqueda.textContent = "Ingrese un nombre para buscar.";
    return;
  }

  const encontrado = estudiantes.find(est => est.nombre.toLowerCase() === nombreBuscado);

  if (!encontrado) {
    resultadoBusqueda.className = "alert alert-warning mt-2";
    resultadoBusqueda.textContent = "No se encontró ningún estudiante con ese nombre.";
    return;
  }

  resultadoBusqueda.className = "alert alert-success mt-2";
  resultadoBusqueda.textContent =
    `${encontrado.nombre} - ${encontrado.carrera} - Promedio: ${encontrado.promedio.toFixed(2)} - Estado: ${encontrado.estado} - Rendimiento: ${encontrado.rendimiento}`;
}

// Actividades 14, 15, 16, 19
function actualizarResumenCurso() {
  const resumen = document.getElementById("resumenCurso");
  resumen.classList.remove("d-none");

  if (estudiantes.length === 0) {
    resumen.textContent = "Aún no se han registrado estudiantes.";
    return;
  }

  let aprobados = 0;
  let recuperacion = 0;
  let reprobados = 0;
  let sumaPromedios = 0;
  let mejor = estudiantes[0];
  let peor = estudiantes[0];

  for (const est of estudiantes) {
    if (est.estado === "Aprobado") {
      aprobados++;
    } else if (est.estado === "Recuperacion") {
      recuperacion++;
    } else {
      reprobados++;
    }

    sumaPromedios += est.promedio;

    if (est.promedio > mejor.promedio) {
      mejor = est;
    }
    if (est.promedio < peor.promedio) {
      peor = est;
    }
  }

  const promedioGeneral = sumaPromedios / estudiantes.length;

  resumen.innerHTML = `
    Total de estudiantes evaluados: ${estudiantes.length}<br>
    Aprobados: ${aprobados}, en recuperación: ${recuperacion}, reprobados: ${reprobados}<br>
    Promedio general del curso: ${promedioGeneral.toFixed(2)}/20<br>
    Mejor promedio: ${mejor.nombre} (${mejor.promedio.toFixed(2)})<br>
    Menor promedio: ${peor.nombre} (${peor.promedio.toFixed(2)})
  `;
}

// ===== Limpiar formulario =====
function limpiarFormulario() {
  document.getElementById("nombre").value = "";
  document.getElementById("carrera").value = "";
  document.getElementById("nota1").value = "";
  document.getElementById("nota2").value = "";
  document.getElementById("nota3").value = "";
  document.getElementById("nota4").value = "";
  document.getElementById("resultado").className = "alert mt-4 d-none";
  document.getElementById("resultadoBeca").className = "alert mt-4 d-none";
  document.getElementById("resultadoDetalle").className = "alert alert-light mt-4 d-none";
  document.getElementById("salidaJSON").className = "bg-dark text-white p-3 rounded d-none";
}