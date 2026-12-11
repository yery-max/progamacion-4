# UniConnect SCZ · Primer parcial

La API de Universidad A registra solicitudes de pasantías y verifica los datos académicos mediante el módulo de estudiantes. PostgreSQL relaciona cada solicitud con `students.matricula` mediante una clave foránea.

## Arranque en Windows con PowerShell

Requiere Docker Desktop en ejecución y Node.js 24 con npm. Abra PowerShell en la carpeta donde está `docker-compose.yml` y ejecute los siguientes comandos.

```powershell
Copy-Item .env.example .env
Copy-Item university-a-api/.env.example university-a-api/.env
docker compose up -d university-a-db
Set-Location university-a-api
npm.cmd ci
npm.cmd run start:dev
```

Si ya tiene archivos `.env`, conserve sus valores y compruebe que ambas contraseñas de PostgreSQL coincidan. La configuración de ejemplo usa el puerto `5437` para PostgreSQL y `3001` para NestJS. En la base de desarrollo, `DB_SYNCHRONIZE=true` habilita la creación de las tablas desde las entidades al arrancar.

Cuando NestJS indique que arrancó, abra otra terminal en la raíz del proyecto y cargue los cuatro estudiantes de la consigna.

```powershell
Get-Content -Raw demostracion/estudiantes-referencia.sql | docker compose exec -T university-a-db psql -U university_a -d university_a_db -v ON_ERROR_STOP=1
```

El archivo agrega las matrículas faltantes y conserva los registros que ya existan. Use una base de pruebas sin solicitudes previas para ejecutar la colección completa desde CP01. El registro de una solicitud pendiente o aprobada provoca un 409 si se vuelve a ejecutar el caso con la misma matrícula.

## Demostración en Postman

1. Importe `demostracion/UniConnect_Primer_Parcial.postman_collection.json`. En la aplicación web, use el Desktop Agent para acceder a `localhost`.
2. Ejecute la carpeta **01 - Registro, consultas y actualización** en orden. CP01 guarda el ID asignado en `solicitudId`. Si usa el Runner, active **Keep variable values** para conservar ese ID.
3. Detenga NestJS con **Ctrl+C** y vuelva a ejecutar `npm.cmd run start:dev` desde `university-a-api`. Conserve el volumen `university_a_data`.
4. Ejecute la carpeta **02 - Después de reiniciar la API**. CP12 comprueba que la misma solicitud sigue disponible y conserva el estado `APROBADA`. Si ejecutó los casos por separado, puede colocar el ID devuelto por CP01 en la variable de colección `solicitudId`.

## Resultado de la verificación

La colección se ejecutó con Newman contra la API y PostgreSQL 17.12. Pasaron las 26 aserciones de las dos carpetas. Para CP12 se detuvieron y volvieron a iniciar NestJS y PostgreSQL con el mismo directorio de datos. El resultado de Newman está en `demostracion/resultados-newman.txt`.

## Rutas y respuestas

| Método | Ruta | Resultado |
| --- | --- | --- |
| POST | `/api/internships` | 201, solicitud pendiente |
| GET | `/api/internships` | 200, lista de solicitudes |
| GET | `/api/internships/:id` | 200 si existe, 404 si no existe |
| GET | `/api/internships/student/:matricula` | 200, lista de esa matrícula, vacía si no hay solicitudes |
| PATCH | `/api/internships/:id/status` | 200 al aprobar o rechazar una pendiente, 404 si no existe, 409 si ya terminó |

En el POST, un cuerpo inválido devuelve 400, una matrícula inexistente devuelve 404, una solicitud previa pendiente o aprobada devuelve 409 y el incumplimiento de un requisito académico devuelve 422. Después de un rechazo, el estudiante puede registrar otra solicitud si sigue cumpliendo los requisitos.

El controlador recibe y valida los datos de entrada. El servicio consulta el expediente con `StudentsService` y aplica las reglas académicas. El token `INTERNSHIPS_REPOSITORY` vincula el contrato con la implementación en TypeORM. El índice único parcial impide que dos registros simultáneos creen solicitudes pendientes o aprobadas para la misma matrícula. La actualización exige en la base que la solicitud todavía esté pendiente.

## Publicar la rama desde el ZIP

Si la rama aún no está en GitHub, extraiga el ZIP con `primer-parcial.bundle` incluido. Ejecute estos comandos desde la carpeta extraída usando una cuenta con permisos de escritura en el repositorio.

```powershell
$bundle = (Resolve-Path .\primer-parcial.bundle).Path
git clone https://github.com/yery-max/progamacion-4.git
Set-Location progamacion-4
git fetch "$bundle" refs/heads/primer-parcial:refs/heads/primer-parcial
git switch primer-parcial
git push -u origin primer-parcial
git log -4 --oneline
```

El bundle contiene la rama y sus commits sobre el historial que ya está en GitHub.
