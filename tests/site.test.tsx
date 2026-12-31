import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { App } from '../src/App';
import { projects } from '../src/content/projects';

const open = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

beforeEach(() => {
  window.scrollTo = vi.fn();
  Element.prototype.scrollIntoView = vi.fn();
});
afterEach(cleanup);

test('home links to every case study', () => {
  open('/');
  const hrefs = screen.getAllByRole('link').map((a) => a.getAttribute('href'));
  for (const p of projects) expect(hrefs).toContain(`/projects/${p.slug}`);
});

test.each(projects.map((p) => [p.slug, p] as const))('%s has a complete case study', (slug, project) => {
  open(`/projects/${slug}`);
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(project.name);
  expect(document.title).toContain(project.name);
  for (const name of ['The problem', 'My part', 'How it works', 'Decisions', 'Limitations'])
    expect(screen.getByRole('heading', { level: 2, name })).toBeTruthy();
});

test('every project card says what is under the hood', () => {
  open('/');
  expect(screen.getAllByText('Under the hood')).toHaveLength(projects.length);
  for (const project of projects) expect(screen.getByText(project.underTheHood)).toBeTruthy();
});

test('Meridian separates built from planned and exposes no source link', () => {
  open('/projects/meridian');
  expect(screen.getByText('Planned, not built yet')).toBeTruthy();
  expect(screen.getAllByText('Planned').length).toBeGreaterThan(0);
  expect(within(screen.getByRole('main')).queryByText('View on GitHub')).toBeNull();
});

test('navigating to a project scrolls up and moves focus to the content', () => {
  open('/');
  fireEvent.click(screen.getByRole('link', { name: 'Daffodil' }));
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Daffodil');
  expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'instant' });
  expect(document.activeElement?.id).toBe('main');
});

test.each(['/nope', '/projects/nope'])('%s shows the not-found page', (path) => {
  open(path);
  expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(/doesn’t exist/);
  expect(document.title).toContain('Page not found');
});

test('the footer shows the current year', () => {
  vi.useFakeTimers({ now: new Date(2031, 5, 1), toFake: ['Date'] });
  open('/');
  expect(screen.getByText(/© 2031 Laura Mahoney/)).toBeTruthy();
  vi.useRealTimers();
});

test('the Pupdates diagram links every foreign key to a real column', () => {
  const { diagram } = projects.find((p) => p.slug === 'pupdates-at-the-barn')!;
  if (diagram.kind !== 'schema') throw new Error('expected a schema');
  const keys = (kind: string) =>
    diagram.tables.flatMap((t) => t.columns.filter(([, key]) => key?.includes(kind)).map(([name]) => `${t.name}.${name}`));
  for (const { from, to } of diagram.relations) {
    expect(keys('FK')).toContain(from.join('.'));
    expect(keys('PK')).toContain(to.join('.'));
  }
});

test('the headline shimmers on landing, not after moving around the site', () => {
  open('/');
  expect(screen.getByRole('heading', { level: 1 }).className).toBe('shimmer');
  fireEvent.click(screen.getByRole('link', { name: 'Daffodil' }));
  fireEvent.click(screen.getByRole('link', { name: 'Laura Mahoney' }));
  expect(screen.getByRole('heading', { level: 1 }).className).toBe('');
});

test('Weather Wizard shows a picture of each mood', () => {
  open('/projects/weather-wizard');
  for (const { title, alt } of projects.find((p) => p.slug === 'weather-wizard')!.looks!.shots) {
    expect(screen.getByRole('heading', { level: 3, name: title })).toBeTruthy();
    expect(screen.getByAltText(alt)).toBeTruthy();
  }
});

test('the Weather Wizard backend diagram shows the server between the browser and the model', () => {
  open('/projects/weather-wizard');
  const branch = (name: string) => screen.getByText(name, { selector: '.system-box strong' }).closest('li');
  expect(within(branch('Node server')!).getByText('Claude Haiku 5.5')).toBeTruthy();
  expect(within(branch('Open-Meteo')!).queryByText('Node server')).toBeNull();
});

test.each(['weather-wizard', 'pupdates-at-the-barn'])('%s shows each step of its user flow', (slug) => {
  open(`/projects/${slug}`);
  expect(screen.getByRole('heading', { level: 2, name: 'How someone uses it' })).toBeTruthy();
  const { steps } = projects.find((p) => p.slug === slug)!.userFlow!;
  for (const step of steps) expect(screen.getByRole('heading', { level: 3, name: step.title })).toBeTruthy();
});

test('the Pupdates page lists its other features with their screenshots', () => {
  open('/projects/pupdates-at-the-barn');
  const { title, items, screenshots } = projects.find((p) => p.slug === 'pupdates-at-the-barn')!.otherFeatures!;
  expect(screen.getByRole('heading', { level: 2, name: title })).toBeTruthy();
  for (const item of items) expect(screen.getByText(item.title)).toBeTruthy();
  for (const shot of screenshots) expect(screen.getByAltText(shot.alt)).toBeTruthy();
});

test('the Pupdates page walks through an alert about two dogs', () => {
  open('/projects/pupdates-at-the-barn');
  const { title, steps } = projects.find((p) => p.slug === 'pupdates-at-the-barn')!.featureFlow!;
  expect(screen.getByRole('heading', { level: 2, name: title })).toBeTruthy();
  for (const step of steps) {
    expect(screen.getByRole('heading', { level: 3, name: step.title })).toBeTruthy();
    expect(screen.getByAltText(step.alt)).toBeTruthy();
  }
});
