CotizaFácil 6.0

Sistema de gestión y cotización para restaurantes, negocios de alimentos y servicios de eventos.

Estado del proyecto

Versión: 6.0
Estado: Integración de autenticación y sincronización en fase de validación.
Repositorio: GitHub
Despliegue: Cloudflare Workers
Base de datos: Firebase Firestore
Autenticación: Firebase Authentication (correo y contraseña).

Tecnologías

* HTML, CSS y JavaScript.
* Firebase Authentication.
* Cloud Firestore.
* Cloudflare Workers.
* GitHub para control de versiones y despliegue automático.

Configuración

El proyecto utiliza Firebase con el identificador:

cotizafacil-9e0a2

La aplicación utiliza autenticación por correo electrónico y contraseña.

Los datos del negocio se organizan bajo:

businesses/{businessId}

La información sincronizada de la aplicación se almacena en:

businesses/{businessId}/appData/v6

Los respaldos se almacenan en:

businesses/{businessId}/backups

Los miembros del negocio se registran en:

businesses/{businessId}/members/{uid}

Las invitaciones se registran en:

businesses/{businessId}/invitations

Inicio de sesión y espacio de trabajo

Al iniciar sesión, la aplicación:

1. Comprueba la autenticación del usuario.
2. Identifica su espacio de trabajo.
3. Comprueba si existe el documento del negocio.
4. Crea el negocio si todavía no existe.
5. Comprueba y registra la membresía del propietario.
6. Comprueba el perfil del usuario.
7. Consulta los datos sincronizados en Firestore.
8. Inicializa la sincronización en tiempo real.

La inicialización utiliza operaciones secuenciales para facilitar la identificación de errores de permisos.

Datos locales y sincronización

La aplicación conserva los datos locales en el navegador mediante localStorage.

Cuando el espacio de trabajo todavía no tiene información en la nube y existen registros locales, se muestra una confirmación:

* Aceptar: importa los datos locales al espacio de trabajo.
* Cancelar: comienza con la nube vacía y conserva una copia local de respaldo.

Los datos anteriores no deben eliminarse manualmente durante la validación.

La sincronización utiliza revisiones para detectar cambios simultáneos y evitar sobrescrituras accidentales.

Seguridad de Firestore

Las reglas de seguridad controlan el acceso a:

* Perfiles de usuario.
* Negocios.
* Membresías.
* Datos sincronizados.
* Respaldos.
* Invitaciones.

El propietario tiene acceso administrativo a su negocio.

La lectura y escritura de los datos sincronizados requieren una membresía activa o la condición de propietario contemplada en las reglas.

Importante: la creación de invitaciones pendientes todavía no equivale a una aceptación de invitación ni concede acceso automático a otro usuario. El flujo completo de invitaciones y los permisos independientes por módulo están pendientes de implementación y validación.

Instalación y despliegue

1. Abrir el repositorio de CotizaFácil en GitHub.
2. Reemplazar el archivo index.html por la versión actualizada.
3. Guardar los cambios en la rama main.
4. Cloudflare Workers realiza el despliegue automáticamente desde GitHub.
5. Comprobar que la aplicación cargue correctamente.
6. Iniciar sesión y verificar la conexión con Firestore.

No es necesario publicar manualmente en Netlify.

Firebase y costos

El proyecto está diseñado para trabajar con el plan gratuito Firebase Spark.

No se deben activar:

* Firebase Blaze.
* Cloud Functions de pago.
* Servicios que requieran habilitar facturación.

El uso debe mantenerse dentro de los límites gratuitos disponibles.

Validaciones pendientes

Antes de considerar estable la versión 6.0, comprobar:

* [ ]	Inicio de sesión.
* [ ]	Creación del espacio de trabajo.
* [ ]	Registro de la membresía del propietario.
* [ ]	Lectura y escritura de appData/v6.
* [ ]	Sincronización entre dispositivos.
* [ ]	Creación y recuperación de respaldos.
* [ ]	Manejo de conflictos de sincronización.
* [ ]	Invitaciones mediante enlace.
* [ ]	Aceptación de invitaciones.
* [ ]	Permisos efectivos por módulo.
* [ ]	Revocación de acceso a colaboradores.

Política de conservación de datos

No eliminar cuentas de Firebase Authentication ni documentos de Firestore durante las pruebas sin una instrucción expresa.

Los datos de demostración anteriores pueden conservarse como respaldo y no deben importarse automáticamente a la nueva ubicación de datos.

⸻

CotizaFácil 6.0
Sistema de gestión y cotización para negocios.
