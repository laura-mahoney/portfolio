import type { SystemBranch } from '../types/project';

/** Boxes joined by labeled arrows. Reads left to right, or as an indented list on small screens. */
export function System({ title, detail, points, branches }: Omit<SystemBranch, 'label'>) {
  return (
    <div className="system">
      <div className="system-box">
        <strong>{title}</strong>
        <span>{detail}</span>
        {points && (
          <ul>
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
      </div>
      {branches && (
        <ul className="system-branches">
          {branches.map(({ label, ...branch }) => (
            <li key={branch.title}>
              <span className="system-link">{label}</span>
              <System {...branch} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
