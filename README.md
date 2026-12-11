# UniConnect SCZ – Primer parcial

En este parcial agregué el módulo `internships` a la API de la Universidad A. Permite registrar y consultar solicitudes de pasantías, además de aprobarlas o rechazarlas.

Antes de registrar una solicitud, el sistema consulta la matrícula en el módulo de estudiantes. El estudiante debe estar activo, cursar al menos quinto semestre y tener un promedio de 80 o más. La pasantía debe durar entre 120 y 480 horas. Si la matrícula ya tiene una solicitud pendiente o aprobada, el sistema rechaza el nuevo registro.

Cada solicitud empieza en estado `PENDIENTE`. Una vez aprobada o rechazada, su estado queda cerrado. Los datos se guardan en PostgreSQL mediante TypeORM y siguen disponibles después de reiniciar la API.

| Método | Ruta | Qué hace |
| --- | --- | --- |
| POST | `/api/internships` | Registra una solicitud |
| GET | `/api/internships` | Lista las solicitudes |
| GET | `/api/internships/:id` | Busca una solicitud por ID |
| GET | `/api/internships/student/:matricula` | Consulta las solicitudes de un estudiante |
| PATCH | `/api/internships/:id/status` | Aprueba o rechaza una solicitud pendiente |

La [colección de Postman](demostracion/UniConnect_Primer_Parcial.postman_collection.json) incluye los casos del parcial. En [resultados-newman.txt](demostracion/resultados-newman.txt) están los resultados de la prueba, incluida la consulta después de reiniciar.
