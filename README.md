CotizaFácil 5.0

Sistema de gestión, cotizaciones y control de rentabilidad para negocios de eventos, restaurantes y servicios de catering.

CotizaFácil es una aplicación web diseñada para facilitar la administración de cotizaciones, clientes, recetas, insumos, inventario, gastos y eventos desde una sola plataforma.

Su objetivo es ayudar a los negocios a calcular costos reales, organizar sus operaciones y conocer la rentabilidad de cada evento.

⸻

Módulos disponibles

1. Resumen del negocio

* Indicadores de cotizaciones activas.
* Valor cotizado y pagos recibidos.
* Saldos pendientes.
* Utilidad estimada.
* Próximos eventos y actividad reciente.
* Alertas operativas.

2. Cotizaciones

* Creación y administración de cotizaciones.
* Registro de clientes y datos del evento.
* Cálculo de costos y precios.
* Control de anticipos, pagos y saldos.
* Estados de cotización.
* Historial, duplicación e impresión.
* Exportación de información.

3. Recetas

* Registro de recetas.
* Cálculo de costos por porción.
* Control de ingredientes y cantidades.
* Consideración de mermas y preparación.

4. Ingredientes e insumos

* Catálogo de ingredientes.
* Registro de unidades de compra.
* Precios y costos base.
* Consulta y búsqueda de insumos.

5. Paquetes

* Organización de paquetes y propuestas para eventos.

6. Calendario

* Visualización de eventos.
* Organización de fechas.
* Consulta de eventos programados.

7. Clientes

* Directorio generado a partir de las cotizaciones.
* Historial de cotizaciones por cliente.
* Consulta de datos de contacto.
* Seguimiento de actividad comercial.

8. Rentabilidad

* Comparación entre ventas y costos.
* Cálculo de utilidad.
* Margen de rentabilidad.
* Reportes por periodo.
* Exportación de resultados.

9. Inventario

* Control de existencias.
* Stock mínimo.
* Registro de entradas y salidas.
* Historial de movimientos.
* Valor estimado del inventario.
* Administración de proveedores.

10. Finanzas

* Registro de egresos.
* Clasificación de gastos.
* Asociación de gastos a eventos.
* Consulta de ingresos, egresos y saldos.
* Exportación de movimientos.

11. Equipo

* Preparación de colaboradores.
* Configuración de roles y permisos.
* Registro local de colaboradores pendientes de integración con Firebase.

12. Ajustes y respaldos

* Configuración del negocio.
* Exportación de respaldos.
* Importación de información.
* Almacenamiento local del navegador.

⸻

Tecnologías

Tecnología	Función
HTML5	Estructura de la aplicación
CSS3	Diseño adaptable
JavaScript	Lógica y funcionalidades
LocalStorage	Persistencia local actual
GitHub	Control de versiones y código fuente
Cloudflare Workers	Publicación de la aplicación
Firebase Authentication	Servicio preparado para autenticación
Cloud Firestore	Base de datos preparada para integración

⸻

Estado del proyecto

Versión actual: 5.0

La aplicación cuenta con módulos funcionales y almacenamiento local mediante el navegador.

Infraestructura configurada

* Repositorio de GitHub.
* Despliegue mediante Cloudflare Workers.
* Proyecto independiente de Firebase para CotizaFácil.
* Firebase Authentication habilitado.
* Base de datos Cloud Firestore creada.

Funcionalidades pendientes de integración

* Registro e inicio de sesión de usuarios.
* Recuperación de contraseñas.
* Sincronización de información con Firestore.
* Espacios de trabajo privados por negocio.
* Arquitectura multiempresa (multi-tenant).
* Roles y permisos efectivos para colaboradores.
* Invitaciones seguras de usuarios.
* Backend para operaciones administrativas.
* Sincronización entre dispositivos.
* Notificaciones push en segundo plano.

Importante: La configuración de los servicios Firebase no significa que la aplicación ya esté conectada a ellos. La integración y las reglas de seguridad están pendientes.

⸻

Arquitectura prevista

CotizaFácil evolucionará hacia una plataforma multiempresa.

Cada negocio tendrá un espacio de trabajo independiente, con información privada y acceso controlado.

La arquitectura prevista contempla:

* Firebase Authentication para gestionar identidades.
* Cloud Firestore para almacenar información.
* Cloudflare Workers para operaciones de backend.
* Reglas de seguridad para aislar los datos de cada negocio.
* Roles y permisos para propietarios y colaboradores.

Los permisos administrativos y las invitaciones deberán validarse mediante operaciones seguras del backend.

⸻

Despliegue

Aplicación pública:

https://cotizafacil.erickgm55.workers.dev/

Repositorio:

https://github.com/erickgama55/CotizaFacil-

Los cambios se administran mediante GitHub y se publican a través de la integración de despliegue de Cloudflare Workers.

⸻

Desarrollo

CotizaFácil se encuentra en desarrollo activo. La prioridad es evolucionar de una aplicación local a una plataforma comercial en la nube, conservando los módulos existentes y garantizando la privacidad de los datos de cada negocio.

CotizaFácil 5.0 — Cotiza mejor. Controla tus costos. Conoce tu rentabilidad.
