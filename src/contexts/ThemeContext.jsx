import { createContext, useContext, useState, useEffect } from 'react';
import { themeStyles, createGlobalStyles } from '../styles/themes';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    
  const getInitialTheme = () => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || 'light';
  };

  const [theme, setTheme] = useState(getInitialTheme);
  const [isDark, setIsDark] = useState(theme === 'dark');
  const [currentTheme, setCurrentTheme] = useState(themeStyles[theme]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
  };


  useEffect(() => {
    setCurrentTheme(themeStyles[theme]);
    setIsDark(theme === 'dark');
  }, [theme]);


  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    
    const style = document.createElement('style');
    style.textContent = createGlobalStyles(currentTheme);
    document.head.appendChild(style);
    
    return () => {
      document.head.removeChild(style);
    };
  }, [theme, currentTheme]);

  const value = {
    theme,
    isDark,
    currentTheme, 
    toggleTheme,
    setTheme
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};