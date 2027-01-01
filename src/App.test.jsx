import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the code editor heading', () => {
  render(<App />);
  expect(screen.getByText(/Code Editor - Tealfeed/i)).toBeInTheDocument();
});
