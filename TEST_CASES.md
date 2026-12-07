# Casos de prueba

- SUT Movil: Se utilizara SauceLabs My Demo App 
- SUT API: Se utilizara DummyJSON
- Eventos: Apache kafka + kafkaJS + AJV

## Matriz de Casos de Prueba
| ID | Título | Precondiciones | Pasos | Resultado esperado | Prioridad | ¿Automatizado? |
| - | - | - | - | - | - | - |
| TC-01 | Login exitoso con credenciales válidas | App instalada y abierta en pantalla de catálogo; usuario de prueba válido disponible | 1. Abrir menú lateral<br>2. Seleccionar Log In<br>3. Ingresar usuario y contraseña válidos<br>4. Tocar botón Login | El usuario inicia sesión correctamente y se redirige al catálogo de productos sin mensajes de error | Alta | Sí |
| TC-02 | Login fallido con credenciales inválidas | App instalada; usuario en pantalla de Log In | 1. Ingresar un correo no registrado o contraseña incorrecta<br>2. Tocar botón Login | Se impide el acceso y se muestra el mensaje de error indicando que las credenciales no coinciden | Alta | Sí |
| TC-03 | Navegación de catálogo a detalle de producto | App abierta en el catálogo con productos cargados | 1. Ubicar un producto en el listado del catálogo<br>2. Tocar sobre la tarjeta del producto | Se abre la pantalla de detalle mostrando el título, precio y botón Add To Cart correspondientes | Alta | Sí |
| TC-04 | Agregar producto al carrito y validar cambio de estado | Usuario en la pantalla de detalle de un producto con carrito vacío | 1. Tocar Add To Cart<br>2. Verificar el contador del ícono del carrito<br>3. Abrir la vista del carrito | El contador del carrito cambia a 1 y el producto aparece listado con su nombre y cantidad correcta | Alta | Sí |
| TC-05 | Ordenamiento del catálogo por precio | App abierta en la pantalla de catálogo con múltiples productos | 1. Tocar el ícono de ordenamiento superior<br>2. Seleccionar Price - Ascending | Los productos se reordenan de menor a mayor precio sin afectar la selección de artículos | Baja | No |
| TC-06 | Consulta de producto y validación de contrato y rendimiento | API DummyJSON disponible y API_BASE_URL configurada en .env | 1. Enviar petición GET /products/1<br>2. Validar código de estado, cabecera Content-Type, JSON Schema y latencia | Respuesta 200 OK, cabecera application/json, estructura conforme al JSON Schema definido y tiempo menor a 1.5 s | Alta | Sí |
| TC-07 | Creación de producto con datos dinámicos | API DummyJSON disponible y payload generado dinámicamente en ejecución | 1. Generar título, precio, descripción y categoría dinámicos<br>2. Enviar POST/products/add con cabecera JSON<br>3. Validar respuesta, JSON Schema y latencia | Respuesta 201 Created, cuerpo JSON con un id asignado y los datos enviados conformes al contrato, en menos de 1.5 s | Alta | Sí |
| TC-08 | Consulta de recurso inexistente | API DummyJSON disponible | 1. Enviar petición GET /products/999999<br>2. Validar código de error y contrato de respuesta | Respuesta 404 Not Found con mensaje JSON indicando que el producto no fue encontrado | Media | Sí |
| TC-09 | Autenticación con credenciales erróneas | API DummyJSON disponible | 1. Enviar POST /auth/login con usuario o clave inválidos<br>2. Validar código de estado y cuerpo | Respuesta 400 Bad Request rechazando el acceso y devolviendo mensaje de credenciales inválidas sin token | Alta | Sí |
| TC-10 | Búsqueda de productos sin coincidencias (API GET borde) | API DummyJSON disponible | 1. Enviar GET /products/search?q=termino_inexistente_xyz<br>2. Validar estructura vacía | Respuesta 200 OK con arreglo products vacío y total: 0 | Baja | No |
| TC-11 | Publicación y consumo de evento de telemetría GPS  | Broker Apache Kafka activo vía Docker Compose | 1. Asegurar creación del tópico gps-raw-events y suscribir consumidor<br>2. Publicar evento JSON de telemetría (eventId, vehicleId, lat, lng, speed)<br>3. Validar mensaje recibido contra JSON Schema | El consumidor recibe el evento publicado con los mismos valores y estructura válida según el JSON Schema | Media | Sí |

## Justificación de la Priorización

- **Alta:** Se priorizo como prioridad alta a aquellos flujos de autentificación, navegación principal, carrito de compras y contratos críticos de API como lo puede ser creación, consulta y rechazo de accesos inválidos porque constituyen la ruta crítica de conversión y seguridad: un fallo aquí bloquea por completo al usuario, detiene las ventas o expone datos inconsistentes entre backend y aplicación móvil.  

- **Media:** Los casos de manejo de recursos inexistentes tienen prioridad media porque no frenan el flujo principal, pero un código de error mal gestionado degrada la estabilidad de la app y complica el diagnóstico en producción.  

- **Baja:** El ordenamiento visual del catalogo y las busquedas sin coincidencias se clasificaron como prioridad baja y quedaron fuera de la automatización inicial al tener menor impacto operativo, priorizando el retorno de inversión del tiempo de desarrollo en los escenarios críticos.