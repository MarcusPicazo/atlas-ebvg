# 🌍 3D World Explorer | Educational App / Explorador Mundial 3D

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E) ![Three.js](https://img.shields.io/badge/threejs-black?style=for-the-badge&logo=three.js&logoColor=white) ![Globe.gl](https://img.shields.io/badge/Globe.gl-blue?style=for-the-badge&logo=webgl&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white) ![Lucide](https://img.shields.io/badge/Lucide_Icons-pink?style=for-the-badge&logo=lucide)

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen?style=for-the-badge&logo=githubpages)](https://marcuspicazo.github.io/3d-world-explorer-ebvg/)

(Spanish version below)

---

## 🇬🇧 English

An interactive 3D web application designed to help students explore the world. Built with a focus on modern UI/UX principles, real-time data visualization, and seamless internationalization (i18n).

### 🔗 Live Link
Access the live application here: [https://marcuspicazo.github.io/3d-world-explorer-ebvg/](https://marcuspicazo.github.io/3d-world-explorer-ebvg/)

### Features
* **Bilingual Support (i18n):** Seamlessly switch between English and Spanish without reloading the page.
* **Dual Exploration Modes:** Toggle between a macro 'Continents' view and a detailed 'Countries' view.
* **Interactive Data Visualization:** Custom hover effects, dynamic tooltip generation, procedural Canvas textures for specific regions (like transcontinental nations), and smooth altitude transitions.
* **Dynamic Information Panel:** Displays population, area, historical context, and key facts through asynchronous geographic data loading.

### Technologies & Technical Skills
* **Core Logic:** HTML5, Vanilla JavaScript (ES6+), DOM manipulation, and asynchronous data fetching (Natural Earth GeoJSON).
* **3D Rendering:** **Three.js** & **Globe.gl** for high-performance rendering, geographical data mapping, and custom polygon extrusions.
* **UI/UX & Styling:** **Tailwind CSS** for rapid, responsive utility-first design, featuring glassmorphism elements, paired with **Lucide Icons**.

### Data Sources
* **Continent population:** UN DESA, *World Population Prospects 2024* (mid-2024 estimates). "North America" includes Central America and the Caribbean.
* **Country population and GDP:** Natural Earth v5.1.2 (`POP_EST`/`POP_YEAR`, `GDP_MD`/`GDP_YEAR`), based on World Bank data, mostly from 2019.
* **Map:** Natural Earth 1:110m Admin 0 – Countries (public domain).

### How to Run Locally
1. Clone the repository.
2. Run `npm install` to load local dependencies.
3. Start the project with `npm start` (using `serve`) to avoid CORS issues when fetching the GeoJSON.

---

## 🇪🇸 Español

Una aplicación web interactiva en 3D diseñada para ayudar a los estudiantes a explorar el mundo. Construida con un enfoque en principios modernos de UI/UX, visualización de datos en tiempo real e internacionalización (i18n) fluida.

### 🔗 Enlace a la plataforma
Puedes probar el explorador mundial en vivo aquí: [https://marcuspicazo.github.io/3d-world-explorer-ebvg/](https://marcuspicazo.github.io/3d-world-explorer-ebvg/)

### Características
* **Soporte Bilingüe (i18n):** Cambio fluido entre Inglés y Español sin necesidad de recargar la página.
* **Modos de Exploración Dual:** Alterna entre una vista macro de 'Continentes' y una vista detallada de 'Países'.
* **Visualización de Datos Interactiva:** Efectos hover personalizados, tooltips dinámicos, texturas procedurales (Canvas API) para regiones transcontinentales y transiciones suaves de altitud.
* **Panel de Información Dinámico:** Muestra población, área, contexto histórico y datos clave mediante peticiones asíncronas de datos geográficos.

### Tecnologías y Habilidades Técnicas
* **Lógica Central:** HTML5, JavaScript (Vanilla ES6+), manipulación del DOM y manejo asíncrono de datos (Natural Earth GeoJSON).
* **Renderizado 3D:** **Three.js** y **Globe.gl** para visualización de alto rendimiento, mapeo geográfico y extrusión de polígonos.
* **UI/UX y Estilos:** Diseño responsivo y moderno utilizando **Tailwind CSS** (efectos glassmorphism) y **Lucide Icons** para una interfaz limpia.

### Fuentes de los Datos
* **Población por continente:** ONU DESA, *World Population Prospects 2024* (estimaciones a mitad de 2024). "América del Norte" incluye Centroamérica y el Caribe.
* **Población y PIB por país:** Natural Earth v5.1.2 (`POP_EST`/`POP_YEAR`, `GDP_MD`/`GDP_YEAR`), con datos del Banco Mundial, en su mayoría de 2019.
* **Mapa:** Natural Earth 1:110m Admin 0 – Countries (dominio público).

### Cómo Ejecutarlo Localmente
1. Clona el repositorio.
2. Ejecuta `npm install` para instalar las dependencias locales.
3. Inicia el proyecto con `npm start` (usando `serve`) para evitar bloqueos de CORS al solicitar los archivos GeoJSON.

---
Developed by / Desarrollado por **Marco Antonio Escalona García** - Systems Engineer & AI Product Engineer
