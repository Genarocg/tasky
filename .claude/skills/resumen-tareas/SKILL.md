---
name: resumen-tareas
description: Lee data/tasks.json para mostrar un resumen de las tareas pendientes, incluyendo cuáles son y cuál es la pendiente más antigua.
---

1. Lee el archivo `data/tasks.json` en la raíz del proyecto.
2. Filtra las tareas que tengan `status: "pending"` (o que no estén marcadas como hechas).
3. Muestra el número total de tareas pendientes junto con sus títulos o descripciones.
4. Identifica y muestra cuál es la tarea pendiente más antigua (basándose en su `id` menor o en el orden en que aparecen).
