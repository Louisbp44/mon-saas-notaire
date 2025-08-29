// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import DossiersPage from '../app/dossiers/page';

vi.mock('@/lib/supabaseServer', () => ({
  supabaseServer: () => ({
    from: () => ({
      select: () => ({
        order: () => Promise.resolve({ data: [] })
      })
    })
  })
}));

describe('dossiers page', () => {
  it('affiche bouton nouveau dossier', async () => {
    const Component = await DossiersPage();
    render(Component);
    expect(screen.getByText('Nouveau dossier')).toBeInTheDocument();
  });
});
