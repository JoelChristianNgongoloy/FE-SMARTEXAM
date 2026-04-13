import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Badge from './Badge';

describe('Badge', () => {
  it('renders text via text prop', () => {
    render(<Badge text="Active" />);
    expect(screen.getByText('Active')).toBeInTheDocument();
  });

  it('renders children when no text prop', () => {
    render(<Badge>Custom Child</Badge>);
    expect(screen.getByText('Custom Child')).toBeInTheDocument();
  });

  it('applies variant and appearance classes', () => {
    const { container } = render(<Badge text="Danger" variant="danger" appearance="soft" />);
    const badge = container.firstChild as HTMLElement;
    expect(badge.className).toContain('bg-error-50');
    expect(badge.className).toContain('text-error-600');
  });

  it('defaults to primary solid', () => {
    const { container } = render(<Badge text="Default" />);
    const badge = container.firstChild as HTMLElement;
    expect(badge.className).toContain('bg-primary-500');
  });

  it('supports custom className', () => {
    const { container } = render(<Badge text="Tag" className="ml-4" />);
    const badge = container.firstChild as HTMLElement;
    expect(badge.className).toContain('ml-4');
  });
});
