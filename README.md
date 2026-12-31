# EmprendeKit

Herramientas de código abierto para pequeños negocios y emprendedores. Seis calculadoras sencillas para conocer costos, definir precios, entender márgenes, estimar el punto de equilibrio, planear presupuestos y calcular descuentos.

## Usar EmprendeKit

[Abre EmprendeKit en tu navegador](https://ferchomd14.github.io/EmprendeKit/). No requiere instalar nada ni crear una cuenta.

## Versión 0.2.2

- **Costos de producción:** lista editable de materiales, cantidades y costos por unidad de medida, más empaques, mano de obra y otros costos del lote.
- **Precio de venta:** precio sugerido en función del costo y margen bruto objetivo.
- **Margen de utilidad:** utilidad bruta unitaria y total, margen y recargo sobre costo.
- **Punto de equilibrio:** contribución unitaria y unidades necesarias para cubrir costos fijos.
- **Presupuesto:** dinero disponible, asignaciones por categoría, reserva y saldo o faltante.
- **Descuentos:** ahorro y precio final a partir de un porcentaje de descuento.

Las calculadoras operan en el navegador del usuario. No requieren cuentas, bases de datos, credenciales ni el envío de información financiera a un servidor. La interfaz está en español y permite seleccionar MXN o USD; no convierte divisas. La moneda se conserva al navegar dentro de la aplicación, pero los datos y las preferencias no se guardan al recargar. Al salir de una calculadora se reinician sus campos de ejemplo. Los valores iniciales son ejemplos ficticios.

## Ejecutar localmente

Requisitos: Node.js 22.12+ (rama 22.x), 24.x o 26+ y npm.

```bash
git clone https://github.com/FerchoMD14/EmprendeKit.git
cd EmprendeKit
npm ci
npm run dev
```

Abre la dirección local que muestra Vite. Para ejecutar pruebas y compilar:

```bash
npm test
npm run build
npm run preview
```

## Cómo funciona

Consulta [la documentación de fórmulas y supuestos](docs/formulas.md). EmprendeKit es una herramienta educativa y de apoyo a decisiones; no calcula automáticamente impuestos ni sustituye un sistema contable.

## Comunidad y contribuciones

EmprendeKit busca que más pequeños negocios puedan comprender sus cálculos básicos. Si lo utilizas, puedes ayudar sin saber programar: prueba una herramienta, comparte un ejemplo ficticio o explica qué parte te resultó difícil.

- [Reportar un error o proponer una mejora](https://github.com/FerchoMD14/EmprendeKit/issues/new/choose).
- [Ver tareas abiertas](https://github.com/FerchoMD14/EmprendeKit/issues).
- [Guía para contribuir](CONTRIBUTING.md), [código de conducta](CODE_OF_CONDUCT.md) y [política de seguridad](SECURITY.md).
- [Plan de desarrollo](ROADMAP.md) e [historial de cambios](CHANGELOG.md).

La aplicación utiliza React, TypeScript, Vite, Tailwind CSS y Vitest. El núcleo de cálculo vive en `src/formulas.ts` y es independiente de la interfaz. Las contribuciones se revisan mediante pull requests y se prueban antes de integrarse. No publiques información personal, datos financieros reales ni credenciales en el repositorio.

## Licencia

[MIT](LICENSE).
