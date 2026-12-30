import type { Diagram, FlowStep } from '../types/project';
import { Schema } from './Schema';
import { System } from './System';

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

export function DiagramFigure({ diagram }: { diagram: Diagram }) {
  return (
    <figure className="diagram">
      {diagram.kind === 'flow' && <Flow steps={diagram.steps} />}
      {diagram.kind === 'schema' && <Schema tables={diagram.tables} relations={diagram.relations} />}
      {diagram.kind === 'system' && <System {...diagram.root} />}
      <figcaption>{diagram.caption}</figcaption>
    </figure>
  );
}
