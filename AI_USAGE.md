# Uso de la IA

Este documento detalla la forma transparente de como se utilizo la inteligencia artificial como herramienta de apoyo durante el desarrollo de la prueba tecnica, que problemas reales se detectaron en el codigo generado y que decisiones tecnicas fueron tomadas y validadas manualmente.

## Herramientas utilizadas

- **Gemini:** Se utilizo para que me brindara asistencia en una planificacion por fases, como tambien en configuraciones de Playwright, WebdriverIO, Docker Compose y GitHub Actions, redaccion de esquemas JSON y diagnostico de errores de entorno.

## Flujo de Trabajo Aplicado

La IA se utilizo como acelerador de estructura y consulta tecnica, manteniendo el control de ingenieria en cada paso:

1. Definicion de requisitos y matriz de casos de prueba TEST_CASES.md antes de automatizar.
2. Generacion incremental por modulos:
   1. API
   2. Movil
   3. CI/CD
   4. Kafka

## Errores Detectados y Corregidos

El uso de IA no sustituyo la validacion real; durante la ejecucion aparecieron fallos concretos que fueron diagnosticados y corregidos manualmente:

1. **Desajuste de contrato JSON Schema en POST /products/add:**
   - Problema: La propuesta inicial asumio que el endpoint de creacion devolvia el campo sku al igual que GET /products/1, marcandolo como obligatorio en created-product.schema.json .
   - Deteccion: La ejecucion real con Ajv fallo porque necesecitaba un sku.
   - Correccion: Se inspecciono la respuesta real de DummyJSON y se ajustaron el esquema y las aserciones para validar id, title, price y category.

2. **Incompatibilidad de tipos entre WebdriverIO v9 y TypeScript 6.0:**
   - Problema: La configuracion inicial tipo wdio.conf.ts con Options.Testrunner e incluyo import @wdio/types, lo que genero errores de compilacion y un fallo en tiempo de ejecucion. Ademas, TypeScript 6.0 no cargaba automaticamente los globales de Mocha.
   - Correccion: Se migro el tipado a WebdriverIO.Config, se elimino el import en runtime de @wdio/types y se declararon explicitamente mocha, @wdio/globals/types y expect-webdriverio en el campo types de tsconfig.json.

3. **Asercion residual atrapada por GitHub Actions:**
   - Problema: Tras ajustar TC-07, quedo una asercion comparando body.sku contra dynamicPayload.category.
   - Deteccion: El primer run del pipeline de CI/CD en GitHub Actions marco el fallo antes de continuar.
   - Correccion: Se corrigio la asercion a body.category y se verifico el check en verde en GitHub Actions.

## Decisiones Tecnicas Propias

- **Ejecucion en dispositivo fisico Android 15 por USB:** Elegido por rendimiento y fidelidad frente a un emulador, manteniendo compatibilidad con emuladores mediante variables en .env.
- **Aislamiento estricto en pruebas moviles:** Uso de mobile: clearApp y activateApp en beforeEach para asegurar que los 4 casos sean 100% independientes y ejecutables en cualquier orden.
- **Sincronizacion determinista en Kafka:** Espera al evento GROUP_JOIN del consumidor antes de producir el mensaje en gps-raw-events para evitar condiciones de carrera sin recurrir a sleep.