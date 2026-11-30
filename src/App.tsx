import { useState } from 'react';
import './App.css';
import { AppProvider } from './AppContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Home from './pages/Home';
import Solutions from './pages/Solutions';
import SoundStudio from './pages/SoundStudio';
import Relaxation from './pages/Relaxation';
import Wellness from './pages/Wellness';
import Science from './pages/Science';
import Subscription from './pages/Subscription';
import Contact from './pages/contact';
import Settings from './pages/Settings';

function App() {
  const [activePage, setActivePage] = useState('Home')

  function renderPage() {
    switch (activePage) {
      case 'Solutions': return <Solutions onNavigate={setActivePage} />
      case 'Sound Studio': return <SoundStudio />
      case 'Relaxation Library': return <Relaxation />
      case 'Wellness Insights': return <Wellness />
      case 'Science Behind': return <Science />
      case 'Subscription': return <Subscription />
      case 'Contact': return <Contact />
      case 'Settings': return <Settings onNavigate={setActivePage} />
      default: return <Home onNavigate={setActivePage} />
    }
  }

  return (
    <AppProvider>
      <div className="app-layout">
        <Sidebar activePage={activePage} onNavigate={setActivePage} />
        <div className="app-main">
          <Header onNavigate={setActivePage} />
          <main>{renderPage()}</main>
        </div>
      </div>
    </AppProvider>
  )
}

export default App
