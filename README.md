# 📋 Gestor de Tareas | React + Vite

¡Bienvenido al repositorio de mi **Gestor de Tareas**! Esta es una aplicación de página única (SPA) desarrollada para el **Sprint 1**, la cual permite organizar actividades diarias de manera sencilla, rápida y eficiente.

🚀 **[Ver Aplicación en Vivo Aquí](https://tatotacforno-crypto.github.io/gestor-tareas-react/index.html)**

---

## 📖 Acerca del Proyecto

Este proyecto fue construido partiendo desde cero usando **React** (librería de JavaScript para interfaces de usuario) y **Vite** (herramienta de construcción súper rápida). La aplicación te permite:

1. **Crear** tareas nuevas escribiendo en un formulario.
2. **Listar** todas tus tareas en pantalla con un diseño limpio.
3. **Completar** tareas mediante un checkbox que marca la tarea automáticamente (tachándola).
4. **Eliminar** tareas que ya no necesitas mediante un botón interactivo.
5. Ver los **Contadores en tiempo real** de cuántas tareas tienes en Total, Hechas y Pendientes.

Para que se vea moderno, se implementó Vanilla CSS aplicando efectos visuales como "Glassmorphism" (efecto cristal), gradientes, sombreados ("glow") y soporte visual responsivo, todo basado en el patrón y la paleta Dark Mode.

---

## 🏗️ Estructura del Proyecto y Explicación

El proyecto sigue una estructura limpia basada en Componentes Funcionales. La lógica y diseño está dividida de la siguiente manera:

### 📂 Estructura Principal
```
gestor-tareas-react/
├── public/                 # Archivos públicos como el ícono (favicon.svg)
├── src/                    # 🔥 Aquí vive el 100% de la lógica de la App
│   ├── componentes/        # Carpeta donde agrupamos piezas reusables
│   │   ├── Encabezado.jsx  
│   │   ├── Formulario.jsx 
│   │   ├── Lista.jsx
│   │   ├── Item.jsx
│   │   └── PiePagina.jsx 
│   ├── App.css             # Los estilos específicos de nuestra aplicación
│   ├── App.jsx             # El componente PADRE que conecta todo
│   ├── index.css           # Estilos base y variables de colores globales
│   └── main.jsx            # El punto de entrada que "arranca" React
├── index.html              # El esqueleto HTML inicial 
├── package.json            # Las librerías instaladas (incluyendo gh-pages)
└── vite.config.js          # La configuración de nuestro constructor
```

---

## 🧩 ¿Cómo funcionan los Componentes? (Pieza por pieza)

En React dividimos la página en piezas llamadas "Componentes". Estos son los 5 componentes que conforman la aplicación:

### 1. `App.jsx` (El Cerebro)
Es el componente principal. Aquí se encuentra el `useState` que almacena **nuestra lista de tareas**. Este componente se encarga de definir las "Reglas de Negocio" (funciones para agregar, eliminar o completar tareas) y luego se las pasa hacia abajo a los componentes hijos para que ellos las usen.

### 2. `Encabezado.jsx`
Se encarga únicamente de mostrar el nombre de la app, una breve descripción y recibe por parámetros (*props*) la cantidad de tareas para mostrar los indicadores de: **Total, Hechas y Pendientes**.

### 3. `Formulario.jsx`
Es la caja de texto. Tiene su propio "estado local" para guardar lo que el usuario está escribiendo y un botón. Cuando se da clic en "Agregar", este componente le avisa al componente Padre (`App.jsx`) que debe crear una nueva regla usando el texto ingresado.

### 4. `Lista.jsx`
Revisa el listado completo de tareas que le prestó el componente Padre. Si no hay tareas, muestra un mensaje amable de bienvenida ("¡No hay tareas todavía!"). Si sí hay tareas, utiliza la función especial `.map()` para dibujar un `Item.jsx` por cada tarea en el listado.

### 5. `Item.jsx`
Representa **una sola tarea** en la interfaz. Contiene:
- Un checkbox para marcar como completada.
- El texto de la propia tarea.
- Un icono (🗑️) del botón de borrar. 

### 6. `PiePagina.jsx`
Una sección simple en la parte inferior mostrando los créditos, mi nombre como autor, y las tarjetas de tecnología usadas.

---

## 👨‍💻 ¿Cómo ejecutar este proyecto en tu computadora?

Si deseas descargar y correr este código en tu entorno local, sigue estos pasos:

1. Necesitas Node.js instalado.
2. Clona este repositorio:
   ```bash
   git clone https://github.com/tatotacforno-crypto/gestor-tareas-react.git
   ```
3. Entra a la carpeta del proyecto:
   ```bash
   cd gestor-tareas-react
   ```
4. Instala todas las dependencias necesarias:
   ```bash
   npm install
   ```
5. Corre el entorno de desarrollo local:
   ```bash
   npm run dev
   ```
6. Abre tu navegador web en `http://localhost:5173`. ¡Listo!

---

## 🎯 Sprint 1 - Requisitos Completados

Este proyecto fue desarrollado bajo una metodología similar a Scrum usando un tablero Trello. Las 5 Historias de Usuario desarrolladas son:

1. **Como usuario** quiero poder escribir una tarea nueva en un campo de texto y agregarla **para** registrar actividades importantes.
2. **Como usuario** quiero ver todas mis tareas en una lista **para** tener mi día organizado.
3. **Como usuario** quiero marcar una tarea como completada **para** saber en qué he avanzado.
4. **Como usuario** quiero poder eliminar una tarea **para** mantener mi espacio limpio.
5. **Como usuario** quiero ver los contadores de las tareas **para** gestionar mi tiempo.

---

## 🌐 Tecnologías Usadas
* **React 19**
* **Vite 8**
* **CSS3 y Google Fonts**
* **GitHub Pages** (Para el despliegue a producción)

---
*Hecho por Dicson Tapias - 2026*
