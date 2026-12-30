import type { UserFlowStep } from '../types/project';

/** A grid of pictures showing the same thing in different states. */
export function Looks({ shots, caption }: { shots: UserFlowStep[]; caption: string }) {
  return (
    <figure className="looks">
      <ul>
        {shots.map((shot) => (
          <li key={shot.title}>
            <img src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} loading="lazy" />
            <h3>{shot.title}</h3>
            <p>{shot.detail}</p>
          </li>
        ))}
      </ul>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
