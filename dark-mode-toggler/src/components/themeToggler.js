import React, { useContext } from 'react';

import { ThemeContext } from "../libs/context";

const ThemeToggler = () => {

    const {theme, setTheme} = useContext(ThemeContext);

    const handleThemeToggle = (e) => {
      e.preventDefault();

      setTheme(theme === 'light'? 'dark' : 'light');
    }

    return(
        <button
            className="themetoggler"
            onClick={handleThemeToggle}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        >
            <span role="img" aria-hidden="true">
              {theme === 'light'? '🌞' : '🔅'}
            </span>
        </button>
    )
}

export default ThemeToggler;


