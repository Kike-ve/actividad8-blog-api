# Actividad 8: API REST para Blog con Express y MySQL

Este proyecto consiste en el desarrollo de un Backend para la gestión de un Blog utilizando **Node.js**, **Express** y bases de datos relacionales con **MySQL**.

La API permite la gestión completa de **Autores** y **Posts**, estableciendo relaciones entre ellos para recuperar información conjunta y filtrar contenido por autor específico.

## 📋 Tabla de Contenidos
- [Requisitos Previos](#requisitos-previos)
- [Instalación](#instalación)
- [Configuración de Base de Datos](#configuración-de-base-de-datos)
- [Variables de Entorno](#variables-de-entorno)
- [Ejecución](#ejecución)
- [Documentación de la API](#documentación-de-la-api)

## 🛠 Requisitos Previos
* Node.js (v14 o superior)
* MySQL Server (o XAMPP/MAMP)
* MySQL Workbench (opcional, para gestión visual)
* MySQL Workbench (recomendado para importar el esquema)
* Cliente API (Thunder Client, Postman) o navegador web.

## 🚀 Instalación

1.  Clonar el repositorio:
    ```bash
    git clone <URL_DEL_REPOSITORIO>
    ```
2.  Entrar en el directorio del proyecto:
    ```bash
    cd actividad8-blog
    ```
3.  Instalar las dependencias necesarias:
    *(El directorio `node_modules` está excluido por defecto, por lo que este paso es obligatorio)*.
    ```bash
    npm install
    ```

## 🗄 Configuración de la Base de Datos

El proyecto requiere una estructura de tablas específica. Se incluye un archivo SQL para la importación automática.

1.  Abrir un gestor de base de datos (ej. MySQL Workbench).
2.  Abrir y ejecutar el archivo incluido en este proyecto: `blog_schema.sql`.
3.  Esto creará la base de datos `blog_db` y las tablas `autores` y `posts` con sus relaciones (la clave foránea vinculada a autores).

## ⚙️ Variables de Entorno

Crear un archivo llamado `.env` en la raíz del proyecto y define tus credenciales de conexión local:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=contraseña_mysql
DB_NAME=blog_db

