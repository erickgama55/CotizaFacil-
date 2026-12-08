
const CACHE_NAME = "cotizafacil-v4";

const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

// INSTALACIÓN
self.addEventListener("install", event => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);

      // El HTML principal es esencial.
      await cache.add("./index.html");

      // Los demás recursos son opcionales:
      // si alguno falta, no debe impedir la instalación.
      await Promise.all(
        APP_SHELL
          .filter(path => path !== "./index.html")
          .map(path =>
            cache.add(path).catch(error => {
              console.warn("No se pudo guardar en caché:", path, error);
            })
          )
      );

      await self.skipWaiting();
    })()
  );
});

// ACTIVACIÓN
self.addEventListener("activate", event => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();

      await Promise.all(
        keys
          .filter(
            key =>
              key.startsWith("cotizafacil-") &&
              key !== CACHE_NAME
          )
          .map(key => caches.delete(key))
      );

      await self.clients.claim();
    })()
  );
});

// SOLICITUDES
self.addEventListener("fetch", event => {
  const request = event.request;

  if (request.method !== "GET") return;

  const requestURL = new URL(request.url);

  // No interceptar Firebase, Google Fonts ni servicios externos.
  if (requestURL.origin !== self.location.origin) return;

  // HTML: siempre intentar obtener la versión publicada.
  if (
    request.mode === "navigate" ||
    request.destination === "document" ||
    requestURL.pathname.endsWith(".html") ||
    requestURL.pathname.endsWith("/")
  ) {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request, {
            cache: "no-store"
          });

          if (response && response.ok) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(request, response.clone());
          }

          return response;
        } catch (error) {
          const cached =
            await caches.match(request) ||
            await caches.match("./index.html");

          if (cached) return cached;

          return new Response(
            "CotizaFácil no está disponible sin conexión. Comprueba tu conexión a internet.",
            {
              status: 503,
              headers: {
                "Content-Type": "text/plain; charset=utf-8"
              }
            }
          );
        }
      })()
    );

    return;
  }

  // RECURSOS ESTÁTICOS:
  // entregar caché inmediatamente y actualizar en segundo plano.
  event.respondWith(
    (async () => {
      const cached = await caches.match(request);

      const networkUpdate = fetch(request)
        .then(async response => {
          if (response && response.ok) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(request, response.clone());
          }

          return response;
        });

      if (cached) {
        event.waitUntil(
          networkUpdate.catch(error => {
            console.warn("Actualización de caché pendiente:", error);
          })
        );

        return cached;
      }

      try {
        return await networkUpdate;
      } catch (error) {
        return new Response("Recurso no disponible sin conexión.", {
          status: 503
        });
      }
    })()
  );
});
