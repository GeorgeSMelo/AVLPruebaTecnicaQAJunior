# Prueba Tecnica QA Junior - AVL Mobility Solutions

A continuacion voy a explicar como desarrolle cada uno de los puntos solicitados en la Prueba Tecnica para QA Junior pruebas de API, pruebas moviles en Android, retos opcionales de CI/CD y Apache Kafka y cada una de las librerias o herramientas que se usaron para cumplir con el reto.

Author: George Sebastian Melo Mendivelso.

# Tecnologias Utilizadas

- TypeScript.
- Playwright.
- Ajv.
- Appium 2 y UiAutomator2.
- WebdriverIO v9 y Mocha.
- Apache Kafka 3.8 + KafkaJS.
- GitHub Actions.
- Dotenv.

# Instrucciones para ejecutar las pruebas

## Prerrequisitos
- Node.js v20 o superior y npm.
- Android SDK / Platform-Tools y un dispositivo Android fisico con Depuracion USB habilitada.
- Docker Desktop.

## Paso a paso
1. Clonar el repositorio: git clone https://github.com/GeorgeSMelo/AVLPruebaTecnicaQAJunior.git

2. Entrar a la carpeta del proyecto e instalar las dependencias:
   - cd AVLPruebaTecnicaQAJunior
   - npm install

3. Instalar el driver de Android para Appium:
   - npx appium driver install uiautomator2 
   Nota: en caso de que ya lo tengas instalado saldra un error de que ya lo tienes instalado.

4. Crear el archivo ".env" en la raiz a partir de la plantilla ".env.example" se puede hacer con el comando:
   - cp .env.example .env

5. **Preparar el entorno movil:**
   - Descargar el .apk oficial de [SauceLabs My Demo App (React Native)](https://github.com/saucelabs/my-demo-app-rn/releases) y guardarlo en mobile-tests/apps/Android-MyDemoAppRN.apk o tambien puedes usar el siguiente codigo en la terminal para que sea descargado correctamente:
   
   "mkdir .\mobile-tests\apps -Force | Out-Null
$release = Invoke-RestMethod -Uri "https://api.github.com/repos/saucelabs/my-demo-app-rn/releases/latest"
$apkAsset = $release.assets | Where-Object { $_.name -like "*.apk" } | Select-Object -First 1
Invoke-WebRequest -Uri $apkAsset.browser_download_url -OutFile ".\mobile-tests\apps\Android-MyDemoAppRN.apk"
Get-Item .\mobile-tests\apps\Android-MyDemoAppRN.apk | Select-Object Name, Length"

   - Conectar el dispositivo Android por USB (o iniciar el emulador) y verificar su identificador con  y su version con:
      - adb shell getprop ro.build.version.release "Version del celular"
      - adb devices "Identificador del celular"
   - Actualizar ANDROID_UDID y ANDROID_PLATFORM_VERSION en el archivo .env.
   - Nota: Esta suite fue ejecutada y validada sobre un dispositivo fisico con Android 15 conectado por USB.
6. **Ejecutar pruebas de API y abrir el Reporte HTML:**
   - npm run test:api
   - npm run report:api
7. **Ejecutar pruebas moviles:**
   - npm run test:mobile
8. **Ejecutar pruebas de eventos con Apache Kafka:**
   - encendemos docker: 
      -Start-Process "C:\Program Files\Docker\Docker\Docker Desktop.exe" 
      Nota: en caso de que no funcione abrimos la aplicación de docker en nuestro escritorio.
   - Levantar el broker local: docker compose up -d
   - Ejecutar la prueba: npm run test:events
   - Detener el contenedor al finalizar: docker compose down

# Explicacion de las decisiones tecnicas

1. **Arquitectura y organizacion del repositorio**
   - El proyecto se dividio en tres suites independientes segun el tipo de prueba: api-tests/, mobile-tests/ y event-tests/.
   - Toda la configuracion sensible o dependiente del entorno como lo puede ser URLs, timeouts, UDID del celular, ruta del APK y broker de Kafka se centralizo en variables de entorno usando ".env" y su plantilla ".env.example".
   - Se incluyeron "TEST_CASES.md" con la matriz completa de casos y "AI_USAGE.md" documentando de forma transparente el uso de IA y los errores corregidos manualmente.

2. **Pruebas de API con DummyJSON**
   - Se automatizaron 4 casos TC-06 a TC-09 cubriendo flujos exitosos y de error: GET /products/1, POST /products/add, GET /products/999999 y POST /auth/login.
   - En cada peticion se valida codigo de estado HTTP 200, 201, 404, 400, cabecera Content-Type application/json y tiempo de respuesta menor a 1.5 segundos.
   - Para "TC-07" "POST /products/add" se generan datos dinamicos en tiempo de ejecucion titulo, precio y descripcion unicos evitando datos quemados.
   - Se crearon esquemas dedicados en "api-tests/schemas/" para validar la estructura exacta de cada respuesta con JSON Schema.
   - Se configuro la generacion automatica del Reporte HTML de Playwright al finalizar cada ejecucion.

3. **Pruebas Moviles - SauceLabs My Demo App**
   - Se automatizaron 4 flujos principales TC-01 a TC-04: login exitoso, login fallido con validacion de mensaje de error, navegacion del catalogo al detalle de un producto y adicion al carrito validando el contador y el contenido.
   - Se aplico el patron Page Object Model creando una clase base BasePage.ts con esperas explicitas y una clase por pantalla CatalogPage, MenuPage, LoginPage, ProductDetailPage y CartPage.
   - Se utilizaron selectores estables accessibilityId y UiSelector, evitando XPath absolutos y eliminando cualquier espera fija.
   - Los datos de prueba credenciales validas/invalidas, producto y mensajes esperados se separaron en mobile-tests/test-data/mobileData.json.
   - Para garantizar que las 4 pruebas sean 100% independientes entre si, el hook beforeEach limpia el estado de la app mobile: clearApp y la relanza activateApp antes de cada caso.

4. **Integracion Continua con GitHub Actions**
   - Se configuro el workflow .github/workflows/api-tests.yml para ejecutar automaticamente "npm run test:api"
    en cada push y pull_request hacia main.
   - Al finalizar la ejecucion, el pipeline sube el Reporte HTML de Playwright como artefacto descargable playwright-api-report, incluso si alguna prueba falla.

5. **Pruebas de Telemetria con Apache Kafka**
   - Se creo docker-compose.yml usando la imagen oficial apache/kafka:3.8.0 en modo KRaft para levantar el broker local en el puerto 9092.
   - En kafka-telemetry.spec.ts TC-11 se asegura la creacion del topico gps-raw-events, se suscribe el consumidor esperando el evento GROUP_JOIN antes de producir, se envia un evento JSON de telemetria GPS eventId, vehicleId, lat, lng, speed y se valida el mensaje recibido contra su JSON Schema y contra el payload original.

6. **Integracion de librerias y herramientas externas**
   - **Playwright:** Utilizado para ejecutar las pruebas de integracion de API, medir latencia, generar el reporte HTML interactivo y orquestar la prueba de eventos de Kafka.
   - **Ajv:** Libreria usada para compilar y validar los contratos JSON Schema tanto en las respuestas de DummyJSON como en los eventos consumidos desde Kafka.
   - **Appium 2 y UiAutomator2:** Encargados de automatizar la aplicacion Android en el dispositivo fisico e iniciar/detener el servidor de Appium automaticamente al correr npm run test:mobile.
   - **WebdriverIO v9 y Mocha:** Framework principal de ejecucion, aserciones y estructura BDD para la suite movil.
   - **KafkaJS:** Cliente de Apache Kafka para Node.js usado para administrar el topico gps-raw-events, producir el evento de telemetria y consumirlo en la prueba TC-11.
   - **Dotenv:** Utilizada para cargar las variables de configuracion desde .env sin exponer rutas locales ni credenciales en el repositorio.

7. **Sustentacion Tecnica:**
   - a continuacion dejare el link del video donde se deja envidenciado la parte de la sustentación tecnica:
   "https://youtu.be/V7zTVbz5W2E"
   