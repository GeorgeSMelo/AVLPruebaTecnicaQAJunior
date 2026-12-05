# Casos de prueba


## Matriz de Casos de Prueba

| ID | Título | Precondiciones | Pasos | Resultado esperado | Prioridad | ¿Automatizado? |
| - | - | - | - | - | - | - |
| TC-01 | Login exitoso con credenciales válidas  | App instalada y abierta en pantalla de catálogo; usuario de prueba válido disponible | 1. Abrir menú lateral<br>2. Seleccionar Log In<br>3. Ingresar usuario y contraseña válidos<br>4. Tocar botón Login | El usuario inicia sesión correctamente y se redirige al catálogo de productos sin mensajes de error | Alta | - |
| TC-02 | Login fallido con credenciales inválidas  | App instalada; usuario en pantalla de Log In | 1. Ingresar un correo no registrado o contraseña incorrecta<br>2. Tocar botón Login | Se impide el acceso y se muestra el mensaje de error indicando que las credenciales no coinciden | Alta | - |
| TC-03 | Navegación de catálogo a detalle de producto  | App abierta en el catálogo con productos cargados | 1. Ubicar un producto en el listado del catálogo<br>2. Tocar sobre la tarjeta del producto | Se abre la pantalla de detalle mostrando el título, precio, descripción y botón Add To Cart correspondientes | Alta | - |
| TC-04 | Agregar producto al carrito y validar cambio de estado  | Usuario en la pantalla de detalle de un producto con carrito vacío | 1. Tocar Add To Cart<br>2. Verificar el contador del ícono del carrito<br>3. Abrir la vista del carrito | El contador del carrito cambia a 1 y el producto aparece listado con su precio y cantidad correcta | Alta | - |
| TC-05 | Ordenamiento del catálogo por precio | App abierta en la pantalla de catálogo con múltiples productos | 1. Tocar el ícono de ordenamiento superior<br>2. Seleccionar Price - Ascending | Los productos se reordenan de menor a mayor precio sin afectar la selección de artículos | Baja | - |
| TC-06 | Consulta de producto y validación de contrato y rendimiento | API DummyJSON disponible y API_BASE_URL configurada en .env | 1. Enviar petición GET /products/1<br>2. Validar código de estado, cabecera Content-Type, JSON Schema y latencia | Respuesta 200 OK, cabecera application/json`, estructura conforme al JSON Schema definido y tiempo menor a 1.5 s | Alta | Sí |
| TC-07 | Creación de producto con datos dinámicos | API DummyJSON disponible y payload generado dinámicamente en ejecución | 1. Generar título, precio y SKU dinámicos<br>2. Enviar POST /products/add con cabecera JSON<br>3. Validar respuesta y latencia | Respuesta 201 Created, cuerpo JSON con un id asignado y los datos enviados, en menos de 1.5 s | Alta | - |
| TC-08 | Consulta de recurso inexistente | API DummyJSON disponible | 1. Enviar petición GET /products/999999<br>2. Validar código de error y mensaje | Respuesta 404 Not Found con mensaje JSON indicando que el producto no fue encontrado | Media | - |
| TC-09 | Autenticación con credenciales erróneas | API DummyJSON disponible | 1. Enviar POST /auth/login con usuario o clave inválidos<br>2. Validar código de estado y cuerpo | Respuesta 400 Bad Request rechazando el acceso y devolviendo mensaje de credenciales inválidas sin token | Alta | - |
| TC-10 | Búsqueda de productos sin coincidencias (API GET borde) | API DummyJSON disponible | 1. Enviar GET /products/search?q=termino_inexistente_xyz<br>2. Validar estructura vacía | Respuesta 200 OK con arreglo products vacío ([]) y total: 0 | Baja | - |

