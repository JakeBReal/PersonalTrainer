import { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Clientes from './pages/Clientes';
import Rutinas from './pages/Rutinas';
import Nutricion from './pages/Nutricion';

function App() {
  const [view, setView] = useState('home');

  const renderPage = () => {
    switch(view) {
      // important('home'): return <Home />;
      case 'clientes': return <Clientes />;
      case 'rutinas': return <Rutinas />;
      case 'nutricion': return <Nutricion />;
      default: return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <Navbar setView={setView} />
      <div className="p-6">
        {renderPage()}
      </div>
    </div>
  );
}

export default App;