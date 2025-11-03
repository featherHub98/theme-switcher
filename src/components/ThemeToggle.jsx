
import { useTheme } from '../contexts/ThemeContext';
import { getAvailableThemes } from '../styles/themes';

const ThemeToggle = () => {
  const { theme, toggleTheme, isDark, setTheme } = useTheme();
  const availableThemes = getAvailableThemes();

  return (
    <div className="theme-toggle">
      <button 
        onClick={toggleTheme}
        className={`theme-btn ${isDark ? 'dark' : 'light'}`}
        aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      >
        <span className="theme-icon">
          {isDark ? '☀️' : '🌙'}
        </span>
        <span className="theme-text">
          {isDark ? 'Light Mode' : 'Dark Mode'}
        </span>
      </button>
      
      <div className="theme-options">
        <span>Themes: </span>
        {availableThemes.map(themeName => (
          <button 
            key={themeName}
            onClick={() => setTheme(themeName)}
            className={`theme-option ${theme === themeName ? 'active' : ''}`}
            style={{ 
              marginLeft: '0.25rem',
              textTransform: 'capitalize'
            }}
          >
            {themeName}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ThemeToggle;