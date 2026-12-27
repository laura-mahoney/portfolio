import type { Diagram, FlowStep, SchemaTable } from '../types/project';

export function Flow({ steps }: { steps: FlowStep[] }) {
  const mixed = steps.some((s) => s.state === 'planned');
  return (
    <ol className="flow">
      {steps.map((step) => (
        <li key={step.title} className={`flow-step is-${step.state}`}>
          <strong>{step.title}</strong>
          <span>{step.detail}</span>
          {mixed && <em>{step.state === 'built' ? 'Built' : 'Planned'}</em>}
        </li>
      ))}
    </ol>
  );
}

function Schema({ tables }: { tables: SchemaTable[] }) {
  return (
    <ul className="schema">
      {tables.map((table) => (
        <li key={table.name}>
          <h3>
            <code>{table.name}</code>
          </h3>
          <p>{table.purpose}</p>
          {table.references.length > 0 && (
            <ul className="refs">
              {table.references.map(([column, target]) => (
                <li key={column}>
                  <code>{column}</code> <span aria-label="references">→</span> <code>{target}</code>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}

export function DiagramFigure({ diagram }: { diagram: Diagram }) {
  return (
    <figure className="diagram">
      {diagram.kind === 'flow' ? <Flow steps={diagram.steps} /> : <Schema tables={diagram.tables} />}
      <figcaption>{diagram.caption}</figcaption>
    </figure>
  );
}
