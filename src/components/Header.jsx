import { useTheme } from '../contexts/ThemeContext';
import ThemeToggle from './ThemeToggle';

const Header = () => {
  const { theme, isDark } = useTheme();

  return (
    <header className="header">
      <div className="header-content">
        <h1>Theme Switcher App</h1>
        <p>Current theme: <strong>{theme}</strong> {isDark ? '🌙' : '☀️'}</p>
      </div>
      <ThemeToggle />
    </header>
  );
};

export default Header;