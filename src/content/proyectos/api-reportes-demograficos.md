---
title: "API RESTful - Procesamiento Demográfico y Reportes PDF"
description: "Desarrollo de un backend para la gestión, normalización y procesamiento de datos demográficos con generación automatizada de reportes en PDF."
techStack: ["Python", "FastAPI", "SQLite", "ReportLab"]
date: 2026-07-01
repoUrl: "https://github.com/Brian-Dza/Reportes-FastApi"
---

## Arquitectura del Proyecto

Este proyecto se centra en la eficiencia del procesamiento de datos y la entrega rápida de documentos. Se diseñó una arquitectura de endpoints RESTful que permite el consumo seguro de la información.

### Lógica de Base de Datos
Se implementó **SQLite** para el almacenamiento, asegurando una correcta normalización de las tablas para evitar redundancia en los registros demográficos. 

### Generación de Reportes
El core de la aplicación toma los datos crudos desde la base de datos relacional, los procesa a través de la lógica de negocio en **Python**, y utiliza librerías de generación de documentos para compilar y servir reportes en formato PDF listos para el usuario final a través de los endpoints de **FastAPI**.