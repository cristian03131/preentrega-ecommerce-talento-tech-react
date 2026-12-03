# Librería Online — E-commerce en React

> **Trabajo Práctico Final del curso de React para Talento Tech.**

Aplicación web de e-commerce enfocada en la venta de libros, desarrollada en **React** y **Vite**, con catálogo dinámico, vista de detalle, gestión de carrito y panel de administración con persistencia en **Firebase Firestore** y subida de portadas a **ImgBB**.

## Características principales

- **Catálogo y filtrado:** visualización de libros disponibles y filtrado por categoría.
- **Vista de detalle (`ItemDetail` / `ItemDetailContainer`):** información completa del libro (título, autor, editorial, año, categoría, descripción y precio) con soporte para imágenes externas (ImgBB) y rutas relativas adaptadas a `BASE_URL`.
- **Carrito de compras (`CartContext` / `CartItem`):** agregar y eliminar libros, visualizar el subtotal/total y mantener una resolución de imágenes compatible con el despliegue en subrutas como GitHub Pages.
- **Panel de administración y alta de libros (`ProductFormContainer` / `ProductFormUI`):** validación de formulario, prevención de duplicados por nombre y autor, subida de portada a ImgBB y creación/edición/eliminación de productos en Firestore.

## Tecnologías utilizadas

- **Frontend:** React, Vite, React Router DOM
- **Estilos:** CSS Modules y hojas de estilo modulares
- **Backend / Servicios:** Firebase Firestore (`productsService.js`), ImgBB API (`uploadImage.js`)
- **Control de versiones y despliegue:** Git, GitHub y GitHub Pages

## Estructura del proyecto (referencial)

- `src/components/` — Vistas y contenedores principales (catálogo, detalle, carrito y formulario de productos)
- `src/context/` — Estado global del carrito (`CartContext`)
- `src/services/` — Acceso a Firestore (`productsService.js`) y subida de imágenes (`uploadImage.js`)
- `src/utils/` — Validaciones y utilidades auxiliares (como resolución de URLs de imagen)
- `src/firebase/` — Configuración de Firebase

## Acceso de prueba (Panel de Administración)

Para probar las funciones de gestión y alta de libros sin necesidad de registrar una cuenta nueva, podés ingresar al panel con las siguientes credenciales de prueba:

- **Usuario / Correo:** `admin@libreriauniverse.com`
- **Contraseña:** `159632`

> *Nota: estas credenciales corresponden a una cuenta de demostración creada para fines de evaluación del proyecto.*

## Instalación y ejecución en local

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/cristian03131/trabajo-final-ecommerce-talento-tech-react.git
   ```
2. Entrar a la carpeta del proyecto:
   ```bash
   cd trabajo-final-ecommerce-talento-tech-react
   ```
3. Instalar dependencias:
   ```bash
   npm install
   ```
4. Configurar las credenciales de Firebase y variables de entorno según corresponda.
5. Levantar el servidor de desarrollo:
   ```bash
   npm run dev
   ```

## Despliegue

El proyecto está configurado para desplegarse en **GitHub Pages** teniendo en cuenta `base` en `vite.config.js` y el enrutamiento correspondiente para evitar problemas de rutas al recargar o navegar en subdirectorios.

## Autor

- **Cristian Manuel Landeira**