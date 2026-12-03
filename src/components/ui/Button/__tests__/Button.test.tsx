import { fireEvent, render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';

import Button from '../Button';

describe('Button', () => {
  it('calls onClick when pressed', () => {
    const onClick = jest.fn();
    render(<Button onClick={onClick}>Search</Button>);
    fireEvent.click(screen.getByRole('button', { name: 'Search' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Button>Search</Button>);
    expect(await axe(container)).toHaveNoViolations();
  });
});
