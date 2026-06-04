import { render, screen } from '@testing-library/react';
import App from './App';

beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: jest.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    })),
  });

  class MockIntersectionObserver {
    observe = jest.fn();
    unobserve = jest.fn();
    disconnect = jest.fn();
  }

  window.IntersectionObserver = MockIntersectionObserver as unknown as typeof IntersectionObserver;
});

test('affiche le tableau de bord assurance construction', () => {
  render(<App />);
  expect(screen.getByText('Powered by IA Claude')).toBeInTheDocument();
});
