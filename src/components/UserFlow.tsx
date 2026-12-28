import type { UserFlowStep } from '../types/project';

export function UserFlow({ steps }: { steps: UserFlowStep[] }) {
  return (
    <ol className="user-flow">
      {steps.map((step) => (
        <li key={step.title}>
          <img src={step.src} width={step.width} height={step.height} alt={step.alt} loading="lazy" />
          <h3>{step.title}</h3>
          <p>{step.detail}</p>
        </li>
      ))}
    </ol>
  );
}
