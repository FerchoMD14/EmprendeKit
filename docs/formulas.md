# Fórmulas y supuestos

Todos los importes deben estar expresados en la misma moneda (MXN en esta versión). Las entradas son números no negativos, salvo que se indique que deben ser positivos; las cantidades de unidades son enteras.

## Costos de producción

Costo total del lote = materiales + empaques + mano de obra + otros costos atribuibles.

Costo unitario = costo total / unidades producidas.

Las unidades producidas deben ser mayores que cero. No se redondean los cálculos intermedios; en la interfaz los importes se muestran con dos decimales.

## Precio de venta por margen objetivo

Precio = costo unitario / (1 − margen objetivo / 100).

El costo debe ser positivo y el margen objetivo debe estar entre 0% y menos de 100%. El precio sugerido se redondea hacia arriba a centavos para alcanzar el margen objetivo, sujeto a la precisión numérica. No debe confundirse con multiplicar el costo por un recargo.

Ejemplo ficticio: costo de $20 y margen objetivo del 60% → precio sugerido $50.

## Margen de utilidad

Utilidad bruta unitaria = precio − costo.

Margen bruto (%) = utilidad bruta unitaria / precio × 100.

Recargo sobre costo (%) = utilidad bruta unitaria / costo × 100 (no aplica si el costo es cero).

Ingresos totales = precio × unidades vendidas.

Utilidad bruta total = utilidad bruta unitaria × unidades vendidas.

Un margen negativo indica pérdida bruta. Precio de venta positivo; costo y unidades pueden ser cero. La utilidad bruta no es utilidad neta.

## Punto de equilibrio

Contribución unitaria = precio − costo variable unitario.

Unidades de equilibrio = costos fijos / contribución unitaria, redondeadas hacia arriba a una unidad entera. Ingresos necesarios = unidades de equilibrio × precio.

Si la contribución unitaria es cero o negativa, no se alcanza el equilibrio mediante ventas adicionales. El modelo supone precio, costo variable y costos fijos constantes durante un mismo periodo; no modela descuentos por volumen, restricciones de capacidad ni impuestos. Los costos variables deben incluir las comisiones u otros cargos que correspondan a cada venta.
