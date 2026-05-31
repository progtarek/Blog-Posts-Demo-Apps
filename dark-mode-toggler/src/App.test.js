import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import App from './App';

test('renders home navigation item', () => {
  const { getByText } = render(<App />);
  const homeElement = getByText(/Home/i);
  expect(homeElement).toBeInTheDocument();
});
