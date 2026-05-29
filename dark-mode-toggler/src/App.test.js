import React from 'react';
import { render } from '@testing-library/react';
import App from './App';
import '@testing-library/jest-dom/extend-expect';

test('renders header text', () => {
  const { getByText } = render(<App />);
  const textElement = getByText(/Awesome/i);
  expect(textElement).toBeInTheDocument();
});
