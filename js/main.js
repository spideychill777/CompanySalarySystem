  //  1. crearGestor() — CLOSURE + THIS
  //
  //  Debes crear una función "crearGestor()" que retorne un objeto.
  //  El objeto tendrá acceso a un array privado "_empleados" y a
  //  un array privado "_historial", ambos viviendo en el closure.
  //
function crearGestor() {
  const _empleados = [];
  const _historial = [];

  return {
    agregar(empleado, callback) {
      empleado.id = Date.now();
      _empleados.push(empleado);
      _historial.push({
        hora: new Date().toLocaleTimeString(),
        descripcion: `Empleado agregado: ${empleado.nombre}`,
      });
      if (typeof callback === 'function') callback(empleado);
      renderizarLista(_empleados);
      actualizarEstadisticas();
      actualizarHistorial();
    },

    eliminar(id, callback) {
      const index = _empleados.findIndex(e => e.id === id);
      if (index !== -1) {
        const empleado = _empleados[index];
        _empleados.splice(index, 1);
        _historial.push({
          hora: new Date().toLocaleTimeString(),
          descripcion: `Empleado eliminado: ${empleado.nombre}`,
        });
        if (typeof callback === 'function') callback(empleado);
        renderizarLista(_empleados);
        actualizarEstadisticas();
        actualizarHistorial();
      }
    },

    buscar(texto) {
      return _empleados.filter(e => 
        e.nombre.toLowerCase().includes(texto.toLowerCase())
      );
    },

    filtrarDept(dept) {
      if (dept === 'todos') return [..._empleados];
      return _empleados.filter(e => e.departamento === dept);
    },

    estadisticas() {
      const empleados = _empleados;
      const total = empleados.length;
      
      const promSalario = empleados.length > 0 
        ? empleados.reduce((sum, e) => sum + e.salario, 0) / empleados.length
        : 0;
      
      const mayorSalario = empleados.reduce((max, e) => 
        e.salario > (max?.salario || 0) ? e : max, null);
      
      const masAntiguo = empleados.reduce((max, e) => 
        e.antiguedad > (max?.antiguedad || 0) ? e : max, null);

      return {
        total,
        promSalario,
        mayorSalario: mayorSalario?.nombre || 'N/A',
        masAntiguo: masAntiguo?.nombre || 'N/A'
      };
    },

    obtenerEmpleados() {
      return [..._empleados];
    },

    obtenerHistorial() {
      return [..._historial];
    },

    limpiarHistorial() {
      _historial.length = 0;
      actualizarHistorial();
    }
  };
}
  //  El objeto retornado debe tener estos métodos (que usan THIS):
  //
  //  · agregar(empleado, callback)
  //      - Agrega el empleado al array privado _empleados
  //      - Registra la acción en _historial con hora y descripción
  //      - Ejecuta el callback si es una función, pasándole el empleado
  //      - Actualiza el DOM: lista, estadísticas e historial
  //
  //  · eliminar(id, callback)
  //      - Usa filter() para quitar el empleado con ese id del array privado
  //      - Registra la acción en _historial
  //      - Ejecuta el callback si es una función
  //      - Actualiza el DOM
  //
  //  · buscar(texto)
  //      - Usa filter() con un callback para filtrar por nombre
  //      - Retorna el array filtrado (no modifica el original)
  //
  //  · filtrarDept(dept)
  //      - Usa filter() con un callback para filtrar por departamento
  //      - Si dept es "todos", retorna todos
  //      - Retorna el array filtrado
  //
  //  · estadisticas()
  //      - Usa THIS para llamar a obtenerEmpleados()
  //      - Usa reduce() para calcular el salario promedio
  //      - Usa reduce() para encontrar al de mayor salario
  //      - Usa reduce() para encontrar al más antiguo
  //      - Retorna un objeto con: total, promSalario, mayorSalario, masAntiguo
  //
  //  · obtenerEmpleados()
  //      - Retorna una COPIA del array privado _empleados (usa spread)
  //
  //  · obtenerHistorial()
  //      - Retorna una COPIA del array privado _historial (usa spread)
  //
  //  · limpiarHistorial()
  //      - Vacía el array _historial del closure
  //      - Actualiza el DOM del historial
  // ════════════════════════════════════════════════════════



  // ════════════════════════════════════════════════════════
  //  2. Instancia del gestor
  //
  //  Llama a crearGestor() y guarda el resultado en "const gestor"
  // ════════════════════════════════════════════════════════

const gestor = crearGestor();



  // ════════════════════════════════════════════════════════
  //  3. agregarEmpleado() — DOM + CLOSURE + CALLBACK
  //
  //  Se llama al presionar "Agregar empleado".
  // ════════════════════════════════════════════════════════

function agregarEmpleado() {
  const nombre = document.getElementById('inputNombre').value.trim();
  const dept = document.getElementById('inputDept').value;
  const salario = parseFloat(document.getElementById('inputSalario').value);
  const antiguedad = parseInt(document.getElementById('inputAntiguedad').value) || 0;

  if (!nombre || !dept || Number.isNaN(salario) || salario <= 0 || antiguedad < 0) {
    mostrarNotificacion('Completa todos los campos y usa un salario mayor a 0', 'error');
    return;
  }

  const empleado = { nombre, departamento: dept, salario, antiguedad };
  gestor.agregar(empleado, (emp) => {
    mostrarNotificacion(`✓ ${emp.nombre} agregado correctamente`, 'ok');
  });

  limpiarFormulario();
}

  // ════════════════════════════════════════════════════════
  //  4. eliminarEmpleado(id) — DOM + CLOSURE + CALLBACK
  //
  //  Se llama al presionar "✕" en un empleado de la lista.
  // ════════════════════════════════════════════════════════

function eliminarEmpleado(id) {
  const empleados = gestor.obtenerEmpleados();
  const empleado = empleados.find(e => e.id === id);
  if (confirm(`¿Eliminar a ${empleado?.nombre}?`)) {
    gestor.eliminar(id, (emp) => {
      mostrarNotificacion(`⚠ ${emp.nombre} eliminado`, 'warning');
    });
  }
}

  // ════════════════════════════════════════════════════════
  //  5. buscarEmpleados(texto) — CALLBACK + DOM
  //
  //  Se llama al escribir en el buscador (oninput).
  // ════════════════════════════════════════════════════════

function buscarEmpleados(texto) {
  const resultados = gestor.buscar(texto);
  renderizarLista(resultados);
}

  // ════════════════════════════════════════════════════════
  //  6. filtrarPorDept(dept, btnElement) — CALLBACK + DOM
  //
  //  Se llama al presionar un filtro de departamento.
  // ════════════════════════════════════════════════════════

function filtrarPorDept(dept, btnElement) {
  document.querySelectorAll('.filtro-btn').forEach(btn => btn.classList.remove('activo'));
  btnElement.classList.add('activo');
  const resultados = gestor.filtrarDept(dept);
  renderizarLista(resultados);
}

  // ════════════════════════════════════════════════════════
  //  7. renderizarLista(empleados) — DOM
  //
  //  Recibe un array de empleados y los pinta en el DOM.
  // ════════════════════════════════════════════════════════

function renderizarLista(empleados) {
  const listContainer = document.getElementById('listaEmpleados');
  
  if (empleados.length === 0) {
    listContainer.innerHTML = '<div class="estado-vacio"><div class="icono">👥</div>Agrega empleados con el formulario</div>';
    return;
  }

  const maxSalario = Math.max(...empleados.map(e => e.salario));
  
  listContainer.innerHTML = empleados.map(emp => {
    const porcentaje = (emp.salario / maxSalario) * 100;
    const deptClass = `dept-${emp.departamento}`;
    return `
      <div class="empleado-item">
        <div class="emp-info">
          <h3>${emp.nombre}</h3>
          <div class="empleado-detalle">
            <span class="badge-dept ${deptClass}">${emp.departamento.toUpperCase()}</span>
            · $${emp.salario.toLocaleString()} · ${emp.antiguedad} año${emp.antiguedad !== 1 ? 's' : ''}
          </div>
          <div class="barra-salario">
            <div class="barra-relleno" style="width: ${porcentaje}%"></div>
          </div>
        </div>
        <div class="empleado-acciones">
          <button class="btn-eliminar" onclick="eliminarEmpleado(${emp.id})">✕</button>
        </div>
      </div>
    `;
  }).join('');
}

  // ════════════════════════════════════════════════════════
  //  8. actualizarEstadisticas() — THIS + CALLBACKS + DOM
  //
  //  Llama a gestor.estadisticas() — que usa THIS internamente
  // ════════════════════════════════════════════════════════

function actualizarEstadisticas() {
  const stats = gestor.estadisticas();
  document.getElementById('statTotal').textContent = stats.total;
  document.getElementById('statPromSalario').textContent = `$${stats.promSalario.toLocaleString('es-ES', {maximumFractionDigits: 0})}`;
  document.getElementById('statMasAntiguo').textContent = stats.masAntiguo;
  document.getElementById('statMayorSalario').textContent = stats.mayorSalario;
}

  // ════════════════════════════════════════════════════════
  //  9. actualizarHistorial() — CLOSURE + DOM
  //
  //  Llama a gestor.obtenerHistorial() (que retorna la copia del closure)
  // ════════════════════════════════════════════════════════

function actualizarHistorial() {
  const historialLista = document.getElementById('historialLista');
  const historial = gestor.obtenerHistorial();
  
  if (historial.length === 0) {
    historialLista.innerHTML = '<div class="estado-vacio">Sin eventos</div>';
    return;
  }

  historialLista.innerHTML = historial.map(item => `
    <div class="historial-item">
      <span class="hist-dot">●</span>
      <span>${item.descripcion}</span>
      <span class="hist-hora">${item.hora}</span>
    </div>
  `).join('');
}

  // ════════════════════════════════════════════════════════
  //  10. generarReporte() — CALLBACKS + DOM
  //
  //  Lee los inputs #filtroMin y #filtroMax.
  // ════════════════════════════════════════════════════════

function generarReporte() {
  const min = parseFloat(document.getElementById('filtroMin').value) || 0;
  const max = parseFloat(document.getElementById('filtroMax').value) || Infinity;
  
  const empleados = gestor.obtenerEmpleados();
  const filtrados = empleados.filter(e => e.salario >= min && e.salario <= max);
  
  if (filtrados.length === 0) {
    document.getElementById('tablaReporte').innerHTML = '<div class="estado-vacio">Sin resultados en rango</div>';
    return;
  }

  const totalNomina = filtrados.reduce((sum, e) => sum + e.salario, 0);
  
  const filas = filtrados.map(emp => {
    const porcentaje = ((emp.salario / totalNomina) * 100).toFixed(1);
    return `
      <tr>
        <td>${emp.nombre}</td>
        <td><span class="badge-dept dept-${emp.departamento}">${emp.departamento}</span></td>
        <td>$${emp.salario.toLocaleString()}</td>
        <td>${emp.antiguedad}</td>
        <td>${porcentaje}%</td>
      </tr>
    `;
  }).join('');

  document.getElementById('tablaReporte').innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Departamento</th>
          <th>Salario</th>
          <th>Antigüedad</th>
          <th>% Total</th>
        </tr>
      </thead>
      <tbody>
        ${filas}
      </tbody>
    </table>
  `;

  document.getElementById('totalNomina').textContent = `Total Nómina: $${totalNomina.toLocaleString()}`;
  document.getElementById('totalNomina').style.display = 'block';
}

  // ════════════════════════════════════════════════════════
  //  11. crearNotificador() + mostrarNotificacion()
  //
  //  Crea un notificador con CLOSURE para notificaciones auto-removibles
  // ════════════════════════════════════════════════════════

function crearNotificador() {
  let contador = 0;
  
  return function(mensaje, tipo = 'info') {
    contador++;
    const notif = document.createElement('div');
    notif.className = `notif notif-${tipo}`;
    notif.textContent = mensaje;
    notif.id = `notif-${contador}`;
    
    document.getElementById('notifArea').appendChild(notif);
    
    setTimeout(() => {
      notif.remove();
    }, 3000);
  };
}

const mostrarNotificacion = crearNotificador();

  // ════════════════════════════════════════════════════════
  //  12. limpiarFormulario() — DOM
  //
  //  Limpia los 4 inputs del formulario
  // ════════════════════════════════════════════════════════

function limpiarFormulario() {
  document.getElementById('inputNombre').value = '';
  document.getElementById('inputDept').value = '';
  document.getElementById('inputSalario').value = '';
  document.getElementById('inputAntiguedad').value = '';
  document.getElementById('inputNombre').focus();
}

  // ════════════════════════════════════════════════════════
  //  13. limpiarHistorialUI() — CLOSURE + DOM
  //
  //  Llama a gestor.limpiarHistorial() y actualiza el DOM
  // ════════════════════════════════════════════════════════

function limpiarHistorialUI() {
  gestor.limpiarHistorial();
  mostrarNotificacion('Historial limpiado', 'info');
}

function limpiarHistorial() {
  limpiarHistorialUI();
}

  // ════════════════════════════════════════════════════════
  //  14. resetearReporte() — DOM
  //
  //  Limpia los inputs de filtro y vuelve a mostrar estado inicial
  // ════════════════════════════════════════════════════════

function resetearReporte() {
  document.getElementById('filtroMin').value = '';
  document.getElementById('filtroMax').value = '';
  document.getElementById('tablaReporte').innerHTML = '<div class="estado-vacio">Ingresa un rango de salarios</div>';
  document.getElementById('totalNomina').style.display = 'none';
}

  // ════════════════════════════════════════════════════════
  //  INICIALIZACIÓN Y EVENT LISTENERS
  // ════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
  // Mostrar lista inicial
  renderizarLista(gestor.obtenerEmpleados());
  actualizarEstadisticas();
  actualizarHistorial();
  resetearReporte();
});