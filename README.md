# EmprendeKit

Herramientas de código abierto para pequeños negocios y emprendedores. La versión inicial propone cuatro calculadoras sencillas para conocer los costos, definir precios, entender los márgenes y estimar las ventas necesarias para cubrir los costos fijos.

## Usar EmprendeKit

[Abre EmprendeKit en tu navegador](https://ferchomd14.github.io/EmprendeKit/). No requiere instalar nada ni crear una cuenta.

## Primera versión (0.1.0)

- **Costos de producción:** materiales, empaques, mano de obra y otros costos del lote.
- **Precio de venta:** precio sugerido en función del costo y margen bruto objetivo.
- **Margen de utilidad:** utilidad bruta unitaria y total, margen y recargo sobre costo.
- **Punto de equilibrio:** contribución unitaria y unidades necesarias para cubrir costos fijos.

Las calculadoras operan en el navegador del usuario. No requieren cuentas, bases de datos, credenciales ni el envío de información financiera a un servidor. La primera versión usa MXN y español. Los valores iniciales son ejemplos ficticios.

## Ejecutar localmente

Requisitos: Node.js 22 o superior y npm.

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

## Desarrollo y contribuciones

La aplicación utiliza React, TypeScript, Vite, Tailwind CSS y Vitest. El núcleo de cálculo vive en `src/formulas.ts` y es independiente de la interfaz. Las contribuciones y reportes de errores son bienvenidos: consulta [CONTRIBUTING.md](CONTRIBUTING.md).

### Próximos pasos propuestos

- 0.2: registro local de productos e inventario básico.
- 0.3: registro de ventas, gastos e informes.
- 1.0: herramientas integradas y documentación ampliada.

Estos hitos son orientativos y no son promesas de fechas de lanzamiento.

## Licencia

[MIT](LICENSE).
