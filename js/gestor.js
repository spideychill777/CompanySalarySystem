export function crearGestor() {
  const _empleados = [];
  const _historial = [];

  return {
    agregar(empleado) {
      empleado.id = Date.now();
      _empleados.push(empleado);
      _historial.push({
        hora: new Date().toLocaleTimeString(),
        descripcion: `Empleado agregado: ${empleado.nombre}`,
      });
      return empleado;
    },

    eliminar(id) {
      const index = _empleados.findIndex(e => e.id === id);
      if (index === -1) return null;
      const empleado = _empleados[index];
      _empleados.splice(index, 1);
      _historial.push({
        hora: new Date().toLocaleTimeString(),
        descripcion: `Empleado eliminado: ${empleado.nombre}`,
      });
      return empleado;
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
      const promSalario = total > 0
        ? empleados.reduce((sum, e) => sum + e.salario, 0) / total
        : 0;
      const mayorSalario = empleados.reduce((max, e) =>
        e.salario > (max?.salario || 0) ? e : max,
        null
      );
      const masAntiguo = empleados.reduce((max, e) =>
        e.antiguedad > (max?.antiguedad || 0) ? e : max,
        null
      );

      return {
        total,
        promSalario,
        mayorSalario: mayorSalario?.nombre || 'N/A',
        masAntiguo: masAntiguo?.nombre || 'N/A',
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
    },
  };
}
