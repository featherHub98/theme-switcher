import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header';
import Card from './components/Card';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <div className="app">
        <Header />
        <main className="main-content">
          <div className="cards-grid">
            <Card 
              title="Welcome to Context!" 
              content="This app now properly uses themes.js with dynamic CSS variables." 
            />
            <Card 
              title="Theme Persistence" 
              content="Your theme preference is saved and all colors come from themes.js." 
              type="success"
            />
            <Card 
              title="Multiple Themes" 
              content="Switch between light, dark, blue, and green themes with proper color systems." 
              type="warning"
            />
            <Card 
              title="Real-time Updates" 
              content="All components react to theme changes instantly using useContext." 
              type="error"
            />
          </div>
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;