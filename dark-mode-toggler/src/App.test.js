import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import App from './App';

test('renders awesome theme message', () => {
  const { getByText } = render(<App />);
  const messageElement = getByText(/Isn't this light Awesome \?/i);
  expect(messageElement).toBeInTheDocument();
});
