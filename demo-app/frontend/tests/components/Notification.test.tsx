import { render, screen, fireEvent } from '@testing-library/react';
import Notification from '../../src/components/Notification';

describe('Notification Component', () => {
  const mockOnClose = jest.fn();
  const defaultProps = {
    id: '1',
    type: 'info' as const,
    message: 'Test notification',
    onClose: mockOnClose,
  };

  beforeEach(() => {
    mockOnClose.mockClear();
  });

  it('renders notification message', () => {
    render(<Notification {...defaultProps} />);
    expect(screen.getByText('Test notification')).toBeInTheDocument();
  });

  it('renders title when provided', () => {
    render(<Notification {...defaultProps} title="Test Title" />);
    expect(screen.getByText('Test Title')).toBeInTheDocument();
  });

  it('applies correct type class', () => {
    const { container } = render(<Notification {...defaultProps} type="success" />);
    expect(container.querySelector('.notification-success')).toBeInTheDocument();
  });

  it('calls onClose when close button clicked', () => {
    render(<Notification {...defaultProps} />);
    const closeButton = screen.getByLabelText('Close notification');
    fireEvent.click(closeButton);
    expect(mockOnClose).toHaveBeenCalledWith('1');
  });

  it('renders all notification types correctly', () => {
    const types = ['success', 'error', 'warning', 'info'] as const;
    types.forEach((type) => {
      const { container } = render(<Notification {...defaultProps} type={type} />);
      expect(container.querySelector(`.notification-${type}`)).toBeInTheDocument();
    });
  });
});
