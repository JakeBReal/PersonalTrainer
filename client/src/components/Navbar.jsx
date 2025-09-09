export default function Navbar({ setView }) {
  return (
    <nav className="bg-white shadow p-4 flex gap-4">
      <button onClick={() => setView('home')} className="font-semibold hover:text-purple-600">Inicio</button>
      <button onClick={() => setView('clientes')} className="hover:text-purple-600">Clientes</button>
      <button onClick={() => setView('rutinas')} className="hover:text-purple-600">Rutinas</button>
      <button onClick={() => setView('nutricion')} className="hover:text-purple-600">Nutrición</button>
    </nav>
  );
}