===========================================================
      👥 GESTOR DE EMPLEADOS — EJERCICIO INTEGRADOR
===========================================================

¡Bienvenido al Gestor de Empleados! Este es un proyecto pedagógico 
diseñado para consolidar conceptos avanzados de JavaScript Moderno (ES6+). 
El objetivo es construir una aplicación funcional que administre una 
plantilla de trabajadores, procese datos financieros y mantenga un 
historial de acciones, todo mediante una arquitectura basada en 
lógica funcional.

-----------------------------------------------------------
1. 🚀 TECNOLOGÍAS Y CONCEPTOS CLAVE
-----------------------------------------------------------

Este proyecto se enfoca en aplicar patrones de programación específicos:

* CLOSURES (CIERRES): Implementación de variables privadas (_empleados, 
  _historial) para proteger la integridad de los datos.
* CONTEXTO THIS: Manejo correcto del contexto dentro de los métodos 
  del objeto gestor.
* CALLBACKS: Uso intensivo de funciones de retorno para notificaciones 
  dinámicas y procesamiento de datos.
* MÉTODOS DE ARRAY (FUNCIONAL):
    - filter(): Para búsquedas, eliminación y reportes por rango.
    - map(): Para la transformación de datos en elementos de interfaz (UI).
    - reduce(): Para cálculos de promedios, salarios máximos y antigüedad.
* MANIPULACIÓN DEL DOM: Actualización dinámica de listas, estadísticas 
  y notificaciones en tiempo real.

-----------------------------------------------------------
2. 🛠️ ESTRUCTURA DEL PROYECTO
-----------------------------------------------------------

.
├── index.html        # Estructura principal y marcado de la aplicación.
├── css/
│   └── styles.css    # Estilos visuales (Layout, Cards, Badges).
└── js/
    └── main.js       # Lógica central (Gestor, Eventos y Renderizado).

-----------------------------------------------------------
3. FUNCIONALIDADES PRINCIPALES
-----------------------------------------------------------

* GESTIÓN DE PERSONAL: Formulario validado para agregar y eliminar 
  empleados con confirmación mediante callbacks.
* ANÁLISIS Y ESTADÍSTICAS: Visualización en tiempo real del total de 
  empleados, salario promedio, salario máximo y antigüedad.
* FILTROS AVANZADOS: Buscador por nombre y filtrado por departamentos 
  (Tech, Ventas, RRHH, Diseño).
* REPORTE DE NÓMINA: Generación de tablas dinámicas basadas en rangos 
  de salario con cálculo de porcentajes.
* SISTEMA DE NOTIFICACIONES: Sistema basado en closures para alertas 
  temporales (ok/error/info).

-----------------------------------------------------------
4. 👥 COLABORADORES
-----------------------------------------------------------

Agradecimientos especiales a quienes contribuyeron en el desarrollo:

* Violy de la rosa
* Alejandro Gonzalez

-----------------------------------------------------------
5. ✒️ AUTOR
-----------------------------------------------------------

* Daniel Viaña - Riwi Coder

-----------------------------------------------------------
Este proyecto forma parte del módulo de JavaScript Avanzado - Lección 2.
===========================================================