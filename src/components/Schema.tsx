import type { SchemaRelation, SchemaTable } from '../types/project';

type Point = [x: number, y: number];
type End = 'many' | 'one' | 'zero-or-one';

const WIDTH = 176;
const STEP = 217;
const HEAD = 32;
const ROW = 21;

const left = (table: SchemaTable) => table.at[0] * STEP;
const bottom = (table: SchemaTable) => table.at[1] + HEAD + table.columns.length * ROW + 8;
const rowY = (table: SchemaTable, column: string) =>
  table.at[1] + HEAD + (table.columns.findIndex(([name]) => name === column) + 0.5) * ROW;

/** The corners of a relation's line, starting at the table that holds the foreign key. */
function corners({ route, from, to }: SchemaRelation, tables: SchemaTable[]): Point[] {
  const find = (name: string) => tables.find((table) => table.name === name)!;
  const [child, parent] = [find(from[0]), find(to[0])];
  const [childY, parentY] = [rowY(child, from[1]), rowY(parent, to[1])];
  const gap = (STEP - WIDTH) / 2;
  const middle = left(child) + WIDTH / 2;

  if (typeof route === 'object') {
    const { turnX, turnY, endX } = route;
    const startX = turnX < left(child) ? left(child) : left(child) + WIDTH;
    return [[startX, childY], [turnX, childY], [turnX, turnY], [endX, turnY], [endX, bottom(parent)]];
  }

  switch (route) {
    case 'left':
      return [[left(child), childY], [left(child) - gap, childY], [left(child) - gap, parentY], [left(parent) + WIDTH, parentY]];
    case 'right':
      return [[left(child) + WIDTH, childY], [left(parent) - gap, childY], [left(parent) - gap, parentY], [left(parent), parentY]];
    case 'up':
      return [[middle, child.at[1]], [middle, bottom(parent)]];
    case 'down':
      return [[middle, bottom(child)], [middle, parent.at[1]]];
    case 'around': {
      const [turnX, endX, turnY] = [left(child) + WIDTH + gap, left(parent) + 40, bottom(parent) + 26];
      return [[left(child) + WIDTH, childY], [turnX, childY], [turnX, turnY], [endX, turnY], [endX, bottom(parent)]];
    }
  }
}

/** The mark where a line meets a table: a crow's foot for many, a bar for one, a circle for "or none". */
function Mark({ at: [x, y], toward, end }: { at: Point; toward: Point; end: End }) {
  const [dx, dy] = [Math.sign(toward[0] - x), Math.sign(toward[1] - y)];
  const point = (out: number, side: number) => `${x + dx * out + dy * side} ${y + dy * out + dx * side}`;
  const circle = end === 'many' ? 14.5 : 12;
  return (
    <>
      <path d={end === 'many' ? `M${point(0, -5)} L${point(11, 0)} L${point(0, 5)}` : `M${point(6, -5)} L${point(6, 5)}`} />
      {end !== 'one' && <circle cx={x + dx * circle} cy={y + dy * circle} r="3.5" />}
    </>
  );
}

const legend: [End, string][] = [
  ['one', 'Exactly one'],
  ['zero-or-one', 'One or none'],
  ['many', 'Any number'],
];

export function Schema({ tables, relations }: { tables: SchemaTable[]; relations: SchemaRelation[] }) {
  const height = Math.max(...tables.map(bottom)) + 1;
  return (
    <>
      {/* Focusable so keyboard users can scroll it on a small screen. */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <div className="schema" tabIndex={0} role="group" aria-label="Relational diagram">
        <svg viewBox={`-1 0 ${STEP * 4 + WIDTH + 2} ${height}`} aria-hidden="true">
          {relations.map((relation) => {
            const line = corners(relation, tables);
            return (
              <g key={relation.from.join('.')} className="schema-line">
                <path d={`M${line.map((point) => point.join(' ')).join(' L')}`} />
                <Mark at={line[0]} toward={line[1]} end={relation.unique ? 'zero-or-one' : 'many'} />
                <Mark at={line.at(-1)!} toward={line.at(-2)!} end={relation.optional ? 'zero-or-one' : 'one'} />
              </g>
            );
          })}
          {tables.map((table) => (
            <g key={table.name} transform={`translate(${left(table)} ${table.at[1]})`}>
              <rect className="schema-box" width={WIDTH} height={bottom(table) - table.at[1]} rx="8" />
              <path className="schema-rule" d={`M0 ${HEAD - 4} H${WIDTH}`} />
              <text className="schema-name" x="11" y="19">
                {table.name}
              </text>
              {table.columns.map(([name, key], i) => (
                <g key={name} transform={`translate(0 ${HEAD + i * ROW + 15})`}>
                  <text x="11">{name}</text>
                  <text className="schema-key" x={WIDTH - 11} textAnchor="end">
                    {key}
                  </text>
                </g>
              ))}
            </g>
          ))}
          <g className="schema-line" transform={`translate(0 ${height - 66})`}>
            {legend.map(([end, label], i) => (
              <g key={end} transform={`translate(0 ${i * 26})`}>
                <path d="M0 0 H34" />
                <Mark at={[0, 0]} toward={[1, 0]} end={end} />
                <text className="schema-legend" x="46" y="4">
                  {label}
                </text>
              </g>
            ))}
          </g>
        </svg>
      </div>
      <ul className="visually-hidden">
        {relations.map(({ from, to }) => (
          <li key={from.join('.')}>
            {from.join('.')} references {to.join('.')}
          </li>
        ))}
      </ul>
    </>
  );
}
