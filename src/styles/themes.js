export const themeStyles = {
  light: {
    name: 'light',
    primary: '#3b82f6',
    background: '#ffffff',
    text: '#1f2937',
    card: '#f9fafb',
    border: '#e5e7eb',
    shadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444'
  },
  dark: {
    name: 'dark',
    primary: '#60a5fa',
    background: '#111827',
    text: '#f9fafb',
    card: '#1f2937',
    border: '#374151',
    shadow: '0 4px 6px -1px rgba(0, 0, 0, 0.5)',
    success: '#34d399',
    warning: '#fbbf24',
    error: '#f87171'
  },
  blue: {
    name: 'blue',
    primary: '#1d4ed8',
    background: '#dbeafe',
    text: '#1e3a8a',
    card: '#eff6ff',
    border: '#bfdbfe',
    shadow: '0 4px 6px -1px rgba(29, 78, 216, 0.2)',
    success: '#059669',
    warning: '#d97706',
    error: '#dc2626'
  },
  green: {
    name: 'green',
    primary: '#059669',
    background: '#ecfdf5',
    text: '#064e3b',
    card: '#d1fae5',
    border: '#a7f3d0',
    shadow: '0 4px 6px -1px rgba(5, 150, 105, 0.2)',
    success: '#059669',
    warning: '#d97706',
    error: '#dc2626'
  }
};

// CSS variables for global styles
export const createGlobalStyles = (theme) => `
  [data-theme] {
    --primary: ${theme.primary};
    --background: ${theme.background};
    --text: ${theme.text};
    --card: ${theme.card};
    --border: ${theme.border};
    --shadow: ${theme.shadow};
    --success: ${theme.success};
    --warning: ${theme.warning};
    --error: ${theme.error};
  }
`;

// Helper function to get all theme names
export const getAvailableThemes = () => Object.keys(themeStyles);