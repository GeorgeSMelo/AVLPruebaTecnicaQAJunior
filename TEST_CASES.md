# Casos de prueba

## Matriz de Casos de Prueba

| ID | Título | Precondiciones | Pasos | Resultado esperado | Prioridad | ¿Automatizado? |
| - | - | - | - | - | - | - |
| TC-01 | Login exitoso con credenciales válidas  | App instalada y abierta en pantalla de catálogo; usuario de prueba válido disponible | 1. Abrir menú lateral<br>2. Seleccionar Log In<br>3. Ingresar usuario y contraseña válidos<br>4. Tocar botón Login | El usuario inicia sesión correctamente y se redirige al catálogo de productos sin mensajes de error | Alta | - |
| TC-02 | Login fallido con credenciales inválidas  | App instalada; usuario en pantalla de Log In | 1. Ingresar un correo no registrado o contraseña incorrecta<br>2. Tocar botón Login | Se impide el acceso y se muestra el mensaje de error indicando que las credenciales no coinciden | Alta | - |
