import { render, screen, fireEvent } from '@testing-library/react';
import Button from '../../src/components/Button';

describe('Button Component', () => {
  it('renders button with text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('calls onClick handler when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);

    fireEvent.click(screen.getByText('Click me'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('applies primary variant class by default', () => {
    const { container } = render(<Button>Click me</Button>);
    expect(container.querySelector('.button-primary')).toBeInTheDocument();
  });

  it('applies secondary variant class when specified', () => {
    const { container } = render(<Button variant="secondary">Click me</Button>);
    expect(container.querySelector('.button-secondary')).toBeInTheDocument();
  });
});
