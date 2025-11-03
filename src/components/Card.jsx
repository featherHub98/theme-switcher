import { useTheme } from '../contexts/ThemeContext';

const Card = ({ title, content, type = 'default' }) => {
  const { theme, currentTheme } = useTheme();

  const getCardStyle = () => {
    switch (type) {
      case 'success':
        return { borderLeft: `4px solid ${currentTheme.success}` };
      case 'warning':
        return { borderLeft: `4px solid ${currentTheme.warning}` };
      case 'error':
        return { borderLeft: `4px solid ${currentTheme.error}` };
      default:
        return { borderLeft: `4px solid ${currentTheme.primary}` };
    }
  };

  return (
    <div className="card" style={getCardStyle()}>
      <h3 style={{ color: currentTheme.primary }}>{title}</h3>
      <p>{content}</p>
      <div className="card-meta">
        <small>Theme: {theme} | Using CSS variables from themes.js</small>
      </div>
    </div>
  );
};

export default Card;