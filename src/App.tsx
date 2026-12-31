import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, BarChart3, Factory, Github, Info, Menu, Scale, Tag } from 'lucide-react';
import { breakEven, grossMargin, parseNumber, productionCost, sellingPrice } from './formulas';

const tools = [
  { id: 'costos', title: 'Costos de producción', description: 'Descubre cuánto cuesta fabricar tu producto.', icon: Factory },
  { id: 'precio', title: 'Precio de venta', description: 'Define un precio según tu margen objetivo.', icon: Tag },
  { id: 'margen', title: 'Margen de utilidad', description: 'Calcula cuánto ganas por cada venta.', icon: BarChart3 },
  { id: 'equilibrio', title: 'Punto de equilibrio', description: 'Descubre cuántas unidades necesitas vender.', icon: Scale },
] as const;
type ToolId = typeof tools[number]['id'];
type Page = ToolId | 'inicio';
const repository = 'https://github.com/FerchoMD14/EmprendeKit';
const money = (n: number) => new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(n);
const percent = (n: number) => `${n.toLocaleString('es-MX', { minimumFractionDigits: 1, maximumFractionDigits: 2 })}%`;
const integer = (n: number) => n.toLocaleString('es-MX');
const readPage = (): Page => tools.find(tool => `#${tool.id}` === window.location.hash)?.id ?? 'inicio';

type Metric = { label: string; value: string; tone?: 'positive' | 'negative' };
type Calculation = { metrics: Metric[]; message?: string; chart?: { costPct: number; cost: number; profit: number } };
type Field = { label: string; initial: string; kind?: 'units' | 'percent'; help?: string; minimum?: number };
type Definition = {
  heading: string; subtitle: string; action: string; fields: Field[];
  explanation: string; formula: string; caveat: string;
  calculate: (values: number[]) => Calculation | null;
};
const tone = (n: number) => n < 0 ? 'negative' as const : 'positive' as const;
const definitions: Record<ToolId, Definition> = {
  costos: {
    heading: 'Costos de producción', subtitle: 'Calcula el costo total de un lote y el costo por unidad.', action: 'Calcular costos',
    fields: [
      { label: 'Materiales e ingredientes', initial: '100' },
      { label: 'Empaques', initial: '25' },
      { label: 'Mano de obra', initial: '75' },
      { label: 'Otros costos del lote', initial: '0', help: 'Incluye otros gastos atribuibles a este lote.' },
      { label: 'Unidades producidas', initial: '10', kind: 'units', minimum: 1 },
    ],
    explanation: 'Suma los costos del mismo lote y divide entre las unidades producidas.',
    formula: 'Costo unitario = costo total del lote ÷ unidades producidas',
    caveat: 'Incluye todos los costos atribuibles al lote. Usa la misma moneda para todos los importes.',
    calculate: ([materials, packaging, labor, other, quantity]) => {
      const result = productionCost(materials, packaging, labor, other, quantity);
      return result ? { metrics: [
        { label: 'Costo total de producción', value: money(result.total) },
        { label: 'Costo unitario', value: money(result.unitCost), tone: 'positive' },
        { label: 'Unidades producidas', value: integer(result.quantity) },
      ] } : null;
    },
  },
  precio: {
    heading: 'Precio de venta', subtitle: 'Calcula un precio que alcance tu margen bruto objetivo.', action: 'Calcular precio',
    fields: [
      { label: 'Costo unitario', initial: '20', minimum: 0.01 },
      { label: 'Margen bruto objetivo (%)', initial: '60', kind: 'percent', help: 'Entre 0 y menos de 100%.' },
    ],
    explanation: 'El margen se calcula sobre el precio de venta, no sobre el costo. El precio sugerido se redondea hacia arriba al centavo.',
    formula: 'Precio = costo unitario ÷ (1 − margen objetivo / 100)',
    caveat: 'El resultado no incluye automáticamente impuestos, comisiones ni gastos no registrados en el costo.',
    calculate: ([cost, target]) => {
      const result = sellingPrice(cost, target);
      return result ? { metrics: [
        { label: 'Precio de venta sugerido', value: money(result.price), tone: 'positive' },
        { label: 'Utilidad bruta unitaria', value: money(result.profit), tone: tone(result.profit) },
        { label: 'Margen bruto estimado', value: percent(result.actualMargin), tone: 'positive' },
      ] } : null;
    },
  },
  margen: {
    heading: 'Calculadora de margen', subtitle: 'Calcula la utilidad y el margen bruto de tu producto.', action: 'Calcular margen',
    fields: [
      { label: 'Costo unitario', initial: '20' },
      { label: 'Precio de venta', initial: '50', minimum: 0.01 },
      { label: 'Unidades vendidas', initial: '100', kind: 'units' },
    ],
    explanation: 'El margen expresa la utilidad como porcentaje del precio de venta. El recargo (markup) expresa la utilidad como porcentaje del costo.',
    formula: 'Margen bruto = (precio − costo) ÷ precio × 100',
    caveat: 'El margen bruto no considera otros gastos del negocio (como operación, administración, marketing o impuestos) si no están incluidos en el costo.',
    calculate: ([cost, price, quantity]) => {
      const result = grossMargin(cost, price, quantity);
      if (!result) return null;
      return {
        metrics: [
          { label: 'Utilidad bruta unitaria', value: money(result.unitProfit), tone: tone(result.unitProfit) },
          { label: 'Margen bruto', value: percent(result.margin), tone: tone(result.margin) },
          { label: 'Ingresos totales', value: money(result.revenue), tone: 'positive' },
          { label: 'Utilidad bruta total', value: money(result.totalProfit), tone: tone(result.totalProfit) },
          { label: 'Recargo sobre costo', value: result.markup === null ? 'No aplica' : percent(result.markup) },
        ],
        ...(result.margin < 0 ? { message: 'Vendes por debajo del costo. El margen bruto es negativo.' } : { chart: { costPct: 100 - result.margin, cost: result.totalCost, profit: result.totalProfit } }),
      };
    },
  },
  equilibrio: {
    heading: 'Punto de equilibrio', subtitle: 'Calcula las ventas necesarias para cubrir tus costos fijos.', action: 'Calcular equilibrio',
    fields: [
      { label: 'Costos fijos del periodo', initial: '1500', help: 'Por ejemplo, renta y gastos fijos mensuales.' },
      { label: 'Precio de venta unitario', initial: '50', minimum: 0.01 },
      { label: 'Costo variable unitario', initial: '20', help: 'Incluye comisiones y costos que cambian por cada unidad.' },
    ],
    explanation: 'Cada unidad aporta la diferencia entre su precio y su costo variable. Para cubrir los costos fijos, se redondea hacia arriba a una unidad completa.',
    formula: 'Unidades de equilibrio = costos fijos ÷ (precio − costo variable)',
    caveat: 'Supone que el precio, el costo variable unitario y los costos fijos permanecen constantes durante el periodo.',
    calculate: ([fixed, price, variableCost]) => {
      const result = breakEven(fixed, price, variableCost);
      if (!result) return null;
      if (result.kind === 'unreachable') return { metrics: [{ label: 'Contribución unitaria', value: money(result.contribution), tone: 'negative' }], message: 'No existe un punto de equilibrio alcanzable con una contribución por unidad igual o menor a cero.' };
      return { metrics: [
        { label: 'Unidades para cubrir costos fijos', value: integer(result.quantity), tone: 'positive' },
        { label: 'Ingresos necesarios', value: money(result.revenue) },
        { label: 'Contribución unitaria', value: money(result.contribution) },
      ] };
    },
  },
};

function Header() {
  const menu = useRef<HTMLDetailsElement>(null);
  return <header className="header">
    <a className="brand" href="#inicio" aria-label="EmprendeKit, inicio" onClick={() => { if (menu.current) menu.current.open = false; }}>
      <span className="brand-mark"><BarChart3 size={30} strokeWidth={2.5} aria-hidden="true" /></span>
      <span><strong>EmprendeKit</strong><span>Herramientas para tu negocio</span></span>
    </a>
    <details className="menu" ref={menu} onKeyDown={event => { if (event.key === 'Escape' && menu.current) { menu.current.open = false; menu.current.querySelector('summary')?.focus(); } }}>
      <summary aria-label="Abrir menú"><Menu size={28} aria-hidden="true" /></summary>
      <nav aria-label="Herramientas">
        {tools.map(tool => <a key={tool.id} href={`#${tool.id}`} onClick={() => { if (menu.current) menu.current.open = false; }}>{tool.title}</a>)}
        <a href={repository} target="_blank" rel="noreferrer">Código en GitHub <Github size={16} aria-hidden="true" /></a>
      </nav>
    </details>
  </header>;
}

function Home() {
  return <section className="home">
    <h1>¿Qué quieres calcular hoy?</h1>
    <div className="tool-grid">
      {tools.map(({ id, title, description, icon: Icon }) => <a className="tool-card" href={`#${id}`} key={id}>
        <span className="tool-icon"><Icon size={36} strokeWidth={1.8} aria-hidden="true" /></span>
        <span><h2>{title}</h2><p>{description}</p></span>
      </a>)}
    </div>
  </section>;
}

function Results({ result, caveat }: { result: Calculation | null; caveat: string }) {
  const chart = result?.chart;
  return <section className="results" aria-labelledby="results-title" id="results" tabIndex={-1}>
    <h2 id="results-title">Resultados</h2>
    <div className="results-content" aria-live="polite" aria-atomic="true">
      {result ? <>
        <dl className="metrics">
          {result.metrics.map(metric => <div className="metric" key={metric.label}><dt>{metric.label}</dt><dd className={metric.tone ?? ''}>{metric.value}</dd></div>)}
        </dl>
        {chart && <div className="margin-chart">
          <div className="chart-bar" aria-hidden="true">
            <div className="chart-cost" style={{ width: `${chart.costPct}%` }}>{chart.costPct >= 18 && percent(chart.costPct)}</div>
            <div className="chart-profit" style={{ width: `${100 - chart.costPct}%` }}>{100 - chart.costPct >= 18 && percent(100 - chart.costPct)}</div>
          </div>
          <div className="chart-key"><span><i className="cost-dot" />Costo ({percent(chart.costPct)}) — {money(chart.cost)}</span><span><i className="profit-dot" />Utilidad bruta ({percent(100 - chart.costPct)}) — {money(chart.profit)}</span></div>
        </div>}
        {result.message && <p className="notice warning"><Info aria-hidden="true" size={20} />{result.message}</p>}
      </> : <p className="notice warning"><Info aria-hidden="true" size={20} />Completa los campos con importes válidos, cantidades enteras y valores dentro de los límites indicados.</p>}
      <p className="notice"><Info aria-hidden="true" size={20} />{caveat}</p>
    </div>
  </section>;
}

function Calculator({ tool }: { tool: ToolId }) {
  const def = definitions[tool];
  const [values, setValues] = useState(def.fields.map(field => field.initial));
  const result = def.calculate(values.map(parseNumber));
  const submit = (event: FormEvent) => { event.preventDefault(); document.getElementById('results')?.focus(); };
  return <section className="calculator">
    <a className="back" href="#inicio"><ArrowLeft size={20} aria-hidden="true" /> Volver</a>
    <h1>{def.heading}</h1>
    <p className="subtitle">{def.subtitle}</p>
    <div className="calculator-grid">
      <form className="input-panel" onSubmit={submit}>
        <p className="currency"><span>Moneda</span><strong>MXN</strong></p>
        {def.fields.map((field, index) => <div className="field" key={field.label}>
          <label htmlFor={`field-${index}`}>{field.label}</label>
          <input id={`field-${index}`} type="number" inputMode={field.kind === 'units' ? 'numeric' : 'decimal'} min={field.minimum ?? 0} max={field.kind === 'percent' ? 99.99 : undefined} step={field.kind === 'units' ? 1 : 'any'} required value={values[index]} onChange={event => setValues(old => old.map((value, i) => i === index ? event.target.value : value))} aria-describedby={field.help ? `help-${index}` : undefined} />
          {field.help && <small id={`help-${index}`}>{field.help}</small>}
        </div>)}
        <button className="calculate-button" type="submit" disabled={!result}>{def.action}</button>
      </form>
      <Results result={result} caveat={def.caveat} />
    </div>
    <details className="formula"><summary>¿Cómo se calcula?</summary><p>{def.explanation}</p><p className="formula-text">{def.formula}</p></details>
  </section>;
}

export default function App() {
  const [page, setPage] = useState<Page>(readPage);
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    const onHash = () => { setPage(readPage()); main.current?.focus(); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  useEffect(() => { document.title = page === 'inicio' ? 'EmprendeKit — Herramientas para tu negocio' : `${definitions[page].heading} · EmprendeKit`; }, [page]);
  return <div className="shell">
    <a className="skip-link" href="#main-content" onClick={event => { event.preventDefault(); main.current?.focus(); }}>Saltar al contenido</a>
    <Header />
    <main id="main-content" ref={main} tabIndex={-1} className="main">{page === 'inicio' ? <Home /> : <Calculator key={page} tool={page} />}</main>
    <footer className="footer"><a href={repository} target="_blank" rel="noreferrer"><Github size={18} aria-hidden="true" /> Proyecto de código abierto · MIT</a><span>v0.1.0</span></footer>
  </div>;
}
