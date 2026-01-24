import { render, screen } from '@testing-library/react';
import StatsCard from '../../../src/components/dashboard/StatsCard';

describe('StatsCard', () => {
  it('renders title and value', () => {
    render(<StatsCard title="Total Users" value={1250} trend="up" />);
    expect(screen.getByText('Total Users')).toBeInTheDocument();
    expect(screen.getByText('1250')).toBeInTheDocument();
  });

  it('displays up trend with green color', () => {
    const { container } = render(
      <StatsCard title="Users" value={100} trend="up" />
    );
    const trend = container.querySelector('.stats-trend');
    expect(trend).toHaveStyle({ color: 'green' });
    expect(trend).toHaveTextContent('↑');
  });

  it('displays down trend with red color', () => {
    const { container } = render(
      <StatsCard title="Users" value={100} trend="down" />
    );
    const trend = container.querySelector('.stats-trend');
    expect(trend).toHaveStyle({ color: 'red' });
    expect(trend).toHaveTextContent('↓');
  });

  it('displays stable trend with gray color', () => {
    const { container } = render(
      <StatsCard title="Users" value={100} trend="stable" />
    );
    const trend = container.querySelector('.stats-trend');
    expect(trend).toHaveStyle({ color: 'gray' });
    expect(trend).toHaveTextContent('→');
  });

  it('renders string values', () => {
    render(<StatsCard title="Duration" value="5m" trend="up" />);
    expect(screen.getByText('5m')).toBeInTheDocument();
  });

  it('displays subtitle when provided', () => {
    render(
      <StatsCard title="Users" value={100} trend="up" subtitle="+15% from last week" />
    );
    expect(screen.getByText('+15% from last week')).toBeInTheDocument();
  });
});
