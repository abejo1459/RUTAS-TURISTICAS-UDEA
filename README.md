# Rutas Turísticas - Evaluación Final 

Muchas gracias por todo, profe, se disfruto mucho el curso. 

Aplicación web Fullstack desarrollada con **Spring Boot**, **JPA**, **PostgreSQL**, **Bootstrap**, **AngularJS** y **Leaflet** para la gestión de rutas turísticas y sus paradas por ciudad.

## Estructura del Proyecto
* `bd/script_rutas_turisticas.sql`: Script SQL para crear las tablas y cargar los datos de prueba en PostgreSQL.
* `src/main/java/com/udea/rutasturisticas/`: Backend en Java (entidades, repositorios y controladores REST).
* `src/main/resources/static/`: Frontend en HTML, Bootstrap y AngularJS (`js/app.js`, `modelos`, `servicios` y `controladores`).

## Instrucciones de Ejecución

1. **Base de datos:**
   * Crear una base de datos en PostgreSQL llamada `rutas_turisticas`.
   * Ejecutar el script ubicado en `bd/script_rutas_turisticas.sql`.
   * Verificar usuario y contraseña de PostgreSQL en `src/main/resources/application.properties`.

2. **Backend y Frontend:**
   * Ejecutar la clase principal `RutasturisticasApplication.java`.
   * Abrir la aplicación web en: `http://localhost:8080/index.html`
   * Abrir la documentación Swagger en: `http://localhost:8080/swagger-ui/index.html`
