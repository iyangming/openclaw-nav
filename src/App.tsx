import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Home } from './pages/Home';
import { Bookmarks } from './pages/Bookmarks';
import { About } from './pages/About';
import { Toaster } from './components/ui/sonner';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'bookmarks' | 'about'>('home');

  return (
    <>
      <Navigation currentView={currentView} onViewChange={setCurrentView} />
      <main className="min-h-screen bg-background">
        {currentView === 'home' && <Home />}
        {currentView === 'bookmarks' && <Bookmarks />}
        {currentView === 'about' && <About />}
      </main>
      <Toaster richColors position="top-center" />
    </>
  );
}

export default App;
