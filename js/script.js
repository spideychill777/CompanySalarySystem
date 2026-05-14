const antiguedad = document.getElementById("inputAntiguedad").value;
const salario = document.getElementById("inputSalario").value;
const departamento = document.getElementById("inputDepartamento").value;
const nombre = document.getElementById("inputNombre").value;

//1. crearGestor() — CLOSURE + THIS
//  Debes crear una función "crearGestor()" que retorne un objeto.
//  El objeto tendrá acceso a un array privado "_empleados" y a
//  un array privado "_historial", ambos viviendo en el closure.

  function crearGestor() {
    const objetos = {
        _empleados : [],
        _historial : [],
    };

    class Empleado {
      constructor(nombre, departamento, salario, antiguedad) {
        this.nombre = nombre;
        this.departamento = departamento;
        this.salario = salario;
        this.antiguedad = antiguedad;
      } // El agregar es el retorno (?)
      
      agregar(callback) {
        // Agrega esta instancia específica al arreglo privado
      objetos._empleados.push(this);

      // Registra el evento en el historial privado
      objetos._historial.push({
        hora: new Date().toLocaleTimeString(),
        descripcion: `Empleado agregado: ${this.nombre}`,
      });
      }
    }
    
    { 
      return empleado}
    ;
  }
  



  //Chicos vamos a intentar comentar las funciones lo mas que podamos para que sea legible el codigo, y podamos comprender mejor el codigo. att: Daniel.
  