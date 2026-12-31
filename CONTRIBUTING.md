# Cómo contribuir a EmprendeKit

Gracias por ayudar a que los cálculos básicos de un pequeño negocio sean más fáciles de comprender. Puedes participar aunque todavía no sepas programar.

## Si usas EmprendeKit

- Prueba las [herramientas](https://ferchomd14.github.io/EmprendeKit/) con un ejemplo ficticio.
- [Abre una incidencia](https://github.com/FerchoMD14/EmprendeKit/issues/new/choose) si encuentras un error, una dificultad o una mejora útil. Antes, busca si ya existe.
- Incluye el nombre de la calculadora, navegador y dispositivo, pasos, resultado esperado y resultado observado. Evita adjuntar datos reales de tu negocio.

## Si desarrollas software

1. Elige una [tarea abierta](https://github.com/FerchoMD14/EmprendeKit/issues) o propone una. Comenta si quieres trabajar en ella para evitar duplicidades.
2. Haz un fork en GitHub y clónalo. Sustituye `TU_USUARIO` por tu nombre de usuario:

   ```bash
   git clone https://github.com/TU_USUARIO/EmprendeKit.git
   cd EmprendeKit
   git switch -c mejora/nombre-descriptivo
   npm ci
   npm run dev
   ```

   Requiere Node.js 22.12+ (rama 22.x), 24.x o 26+ y npm.

3. Mantén las fórmulas puras en `src/formulas.ts`, las pruebas en `tests/formulas.test.ts` y los supuestos en `docs/formulas.md`. Usa React y TypeScript; evita añadir dependencias sin una razón concreta.
4. Valida importes, cantidades, porcentajes y casos límite. Respeta la navegación por teclado, las etiquetas de formulario, los mensajes en español y una pantalla móvil de 320 px.
5. Antes de publicar tu cambio:

   ```bash
   npm test
   npm run build
   npm run preview
   ```

   Prueba visualmente los flujos afectados en la vista previa.

6. Sube tu rama a tu fork y abre una pull request contra `main` del repositorio original. Explica qué problema resuelve, enlaza la incidencia si aplica y describe lo que comprobaste. Incluye capturas con valores ficticios si cambiaste la interfaz.

## Revisión y mantenimiento

- Mantén las pull requests pequeñas, enfocadas y fáciles de revisar.
- No confundas margen con recargo; documenta las unidades y redondeos.
- El mantenedor revisará el alcance y los resultados de CI antes de integrar el cambio. Una propuesta no garantiza su aceptación.
- No se agregarán backend, autenticación, telemetría, almacenamiento remoto ni funciones de inventario o ventas sin una decisión explícita de alcance.
- Respeta el [código de conducta](CODE_OF_CONDUCT.md). Utiliza el [canal de seguridad](SECURITY.md) para vulnerabilidades.

Las contribuciones se realizan bajo la licencia [MIT](LICENSE). No incluyas costos confidenciales, información personal, archivos de negocio privados, credenciales ni contenido que no tengas permiso de compartir.
