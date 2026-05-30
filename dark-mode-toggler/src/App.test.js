import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import App from './App';

test('renders theme text', () => {
  const { getByText } = render(<App />);
  const themeText = getByText(/Isn't this light Awesome \?/i);
  expect(themeText).toBeInTheDocument();
});
