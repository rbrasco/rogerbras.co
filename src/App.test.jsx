import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import Window from './components/window';
import { dict, paths } from './dictionary';

// p5 needs a real canvas; the sketches are not under test here.
vi.mock('./components/p5Canvas', () => ({ default: () => <div data-testid="p5" /> }));

const renderAt = (url) => render(
  <MemoryRouter initialEntries={[url]}>
    <Window dict={dict} isMobile={false} />
  </MemoryRouter>,
);

describe('Window', () => {

  it('renders the homepage with one tab per page', () => {

    renderAt('/');
    expect(screen.getByText(/Welcome to my original idea/)).toBeTruthy();
    for (const { label } of Object.values(paths)) {

      expect(screen.getByText(label)).toBeTruthy();

    }

  });

  it('renders a page and its breadcrumb', () => {

    const key = Object.keys(dict)[0];
    renderAt('/' + key);
    expect(screen.getAllByText(paths[key].label).length).toBe(2);
    expect(screen.getByText(dict[key].Title)).toBeTruthy();

  });

  it('redirects unknown paths to the homepage', () => {

    renderAt('/does-not-exist');
    expect(screen.getByText(/Welcome to my original idea/)).toBeTruthy();

  });

});
