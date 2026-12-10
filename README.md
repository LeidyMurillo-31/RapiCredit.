# RapiCredit — Plataforma Web de Gestión de Préstamos

Desarrollo web con separación de responsabilidades (**HTML, CSS, JS, Node.js/Express y Pruebas Automáticas**) para la gestión digital de solicitudes de préstamos sin sucursal física.

## Estructura del Proyecto
* `HTML/index.html`: Ventana de inicio de sesión.
* `HTML/credito.html`: Interfaz principal con navegador de 3 pestañas (*Quiénes somos*, *Solicitud de préstamo* y *Cerrar sesión*).
* `CSS/styles.css`: Estilos visuales, tipografía, paleta corporativa y diseño responsivo.
* `JS/codigo.js`: Lógica de autenticación, navegación entre pestañas, validación de edad, cálculo salarial y almacenamiento en 4 vectores.
* `JS/servidor.js`: Servidor backend desarrollado en Node.js con Express en el puerto 3000.
* `test/pruebas.test.js`: Pruebas unitarias automatizadas para validar el procesamiento de salarios.

---

## Especificación de Requerimientos

### 1. Requerimientos Funcionales (RF)
* **RF-01 Inicio de sesión:** El sistema debe validar las credenciales `Usuario: Admin1` y `Contraseña: Empresa1` en `index.html` antes de permitir el ingreso.
* **RF-02 Redirección automática:** Al validar credenciales correctas, la aplicación debe redirigir automáticamente a la segunda ventana (`credito.html`).
* **RF-03 Información corporativa (Quiénes somos):** La primera pestaña debe mostrar en dos bloques independientes la **Misión** y la **Visión** de la empresa, junto con un botón que direccione al video corporativo oficial en YouTube.
* **RF-04 Registro de cliente y validación de fecha:** La segunda pestaña debe permitir ingresar primer nombre, fecha de nacimiento (limitada a un máximo de 120 años de antigüedad y sin fechas futuras), profesión y los últimos 3 salarios en pesos colombianos.
* **RF-05 Cálculo de promedio y aprobación:** El sistema debe calcular el promedio de los 3 salarios; si el resultado es estrictamente mayor a **$3.000.000 COP**, el préstamo será **Aprobado**, y si es menor o igual, será **Rechazado**.
* **RF-06 Almacenamiento en 4 vectores:** Al presionar el botón **Guardar**, los datos del cliente deben almacenarse en 4 vectores paralelos (`vecNombres`, `vecFechas`, `vecProfesiones` y `vecSalarios`).
* **RF-07 Cierre de sesión:** La tercera pestaña (**Cerrar sesión**) debe finalizar la vista actual y redirigir nuevamente al login (`index.html`).

### 2. Requerimientos No Funcionales (RNF)
* **RNF-01 Arquitectura modular:** El proyecto debe separar responsabilidades en carpetas y archivos independientes para estructura (`HTML`), presentación (`CSS`), lógica cliente (`JS`), servidor (`Node.js/Express`) y pruebas (`test`).
* **RNF-02 Pruebas automatizadas:** La función `procesarSalarios` debe contar con pruebas automáticas ejecutables mediante el comando `npm test`.
* **RNF-03 Disponibilidad local en servidor:** El backend debe levantarse mediante Express escuchando peticiones en el puerto `3000`.
* **RNF-04 Usabilidad y diseño responsivo:** La interfaz debe adaptarse correctamente a pantallas de escritorio y dispositivos móviles.

### 3. Requerimientos de Dominio (RD)
* **RD-01 Moneda colombiana (COP):** Todos los ingresos salariales y el umbral de aprobación deben manejarse en pesos colombianos.
* **RD-02 Política de solvencia crediticia:** El criterio financiero de aprobación exige un promedio salarial superior a **$3.000.000 COP** en los últimos tres meses.
* **RD-03 Operación 100 % digital:** La entidad opera sin sucursales físicas, por lo que todos los procesos de atención y evaluación se realizan de forma remota.

### 4. Requerimientos de Interfaz (RI)
* **RI-01 Barra de navegación superior:** La ventana `credito.html` debe presentar en su parte superior exactamente 3 pestañas (*Quiénes somos*, *Solicitud de préstamo* y *Cerrar sesión*).
* **RI-02 Retroalimentación visual del estudio:** El resultado del crédito debe mostrarse con diferenciación cromática clara (verde para **Aprobado** y rojo para **Rechazado**) y actualizar la tabla de clientes guardados.
* **RI-03 Identidad corporativa:** La plataforma debe integrar el logotipo, eslogan, paleta de colores corporativos y enlace directo al video institucional de RapiCredit.