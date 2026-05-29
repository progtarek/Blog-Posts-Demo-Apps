import React, { useContext } from 'react';

import { ThemeContext } from "../libs/context";
import Navigation from './navigation';

const ThemeToggler = () => {

    const {theme, setTheme} = useContext(ThemeContext);

    const handleThemeToggle = (e) => {
      e.preventDefault();

      setTheme(theme === 'light'? 'dark' : 'light');
    }

    const nextTheme = theme === 'light' ? 'dark' : 'light';
    const label = `Switch to ${nextTheme} theme`;

    return(
        <button
            className="themetoggler"
            onClick={handleThemeToggle}
            aria-label={label}
            title={label}
        >
            <span role="img" aria-hidden="true">
              {theme === 'light'? '🌞' : '🔅'}
            </span>
        </button>
    )
}

export default ThemeToggler;


