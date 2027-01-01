import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  window.history.pushState({}, '', '/login');
});

test('mostra a tela de login e o menu', () => {
  render(<App />);

  expect(screen.getByLabelText('Login: *')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Moradores' })).toHaveAttribute('href', '/listagem-moradores');
});

test('cancelar limpa os campos do login', () => {
  render(<App />);
  const login = screen.getByLabelText('Login: *');

  fireEvent.change(login, { target: { value: 'maria' } });
  expect(login).toHaveValue('maria');

  fireEvent.click(screen.getByRole('button', { name: 'Cancelar' }));
  expect(login).toHaveValue('');
});
