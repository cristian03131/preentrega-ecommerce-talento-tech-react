# Librería Online — E-commerce en React

> **Trabajo Práctico Final del curso de React para Talento Tech.**

Aplicación web de e-commerce enfocada en la venta de libros, desarrollada en **React** y **Vite**, con catálogo dinámico, vista de detalle, gestión de carrito y panel de administración con persistencia en **Firebase Firestore** y subida de portadas a **ImgBB**.

## Características principales

* **Catálogo y filtrado:** visualización de libros disponibles y filtrado por categoría.
* **Vista de detalle (`ItemDetail` / `ItemDetailContainer`):** información completa del libro (título, autor, editorial, año, categoría, descripción y precio) con soporte para imágenes externas (ImgBB) y rutas relativas adaptadas a `BASE_URL`.
* **Carrito de compras (`CartContext` / `CartItem`):** agregar y eliminar libros, visualizar el subtotal/total y mantener una resolución de imágenes compatible con el despliegue en subrutas como GitHub Pages.
* **Panel de administración y alta de libros (`ProductFormContainer` / `ProductFormUI`):** validación de formulario, prevención de duplicados por nombre y autor, subida de portada a ImgBB y creación/edición/eliminación de productos en Firestore.

## Tecnologías utilizadas

* **Frontend:** React, Vite, React Router DOM
* **Estilos:** CSS Modules y hojas de estilo modulares
* **Backend / Servicios:** Firebase Firestore (`productsService.js`), ImgBB API (`uploadImage.js`)
* **Control de versiones y despliegue:** Git, GitHub y GitHub Pages

## Estructura del proyecto (referencial)

* `src/components/` — Vistas y contenedores principales (catálogo, detalle, carrito y formulario de productos)
* `src/context/` — Estado global del carrito (`CartContext`)
* `src/services/` — Acceso a Firestore (`productsService.js`) y subida de imágenes (`uploadImage.js`)
* `src/utils/` — Validaciones y utilidades auxiliares (como resolución de URLs de imagen)
* `src/firebase/` — Configuración de Firebase

## Instalación y ejecución en local

1. Clonar el repositorio:
   ```bash
   git clone [https://github.com/](https://github.com/)[tu-usuario]/trabajo-final-ecommerce-talento-tech-react.git